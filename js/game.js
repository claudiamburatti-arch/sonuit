/**
 * Sonuit room game logic (multi-device).
 * Shared state via textdb.online (CORS-friendly, static-site compatible).
 * - Master is the authority: reads actions, applies them, publishes full state.
 * - Players send actions and poll state.
 * Room code identifies the shared keys.
 */
const SESSION_KEY = 'sonuit_session_v2';
const TDB = 'https://textdb.online';

function roomKey(code, suffix){ 
  const base = `sonuit4_${String(code||'').toLowerCase().trim()}`;
  return suffix ? `${base}_${suffix}` : base;
}

function defaultState(code){
  return {
    version: 4,
    roomCode: code || '',
    phase: 'lobby', // lobby | playing
    players: [], // {name, cardId, joinedAt}
    usedCardIds: [], // cards extracted by players across rounds (no re-entry in new extraction)
    currentRound: 1,
    selectedPlayerName: null, // master focus
    quartet: { playerName: null, cardIds: [], revealed: false, playerCardId: null },
    votes: {}, // playerName -> cardId (confirmed)
    pendingVotes: {}, // playerName -> cardId (selection before confirm)
    votesVisible: false, // master gate: results shown to players only when true
    tableauPosition: 0,
    updatedAt: Date.now()
  };
}

let _state = null;
let _pollTimer = null;
let _lastPublishedAt = 0;
let _pollInFlight = false;
let _lastRemoteSig = '';
let _lastSendError = '';
let _lastQuartetRevealed = false;
const STATE_CACHE_PREFIX = 'sonuit_state_';
const SEEN_ACTIONS_PREFIX = 'sonuit_seen_actions_';
let _seenActionIds = new Set();

function loadSeenActions(code){
  try{
    const raw = localStorage.getItem(SEEN_ACTIONS_PREFIX + String(code||'').toUpperCase());
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.slice(-300) : []);
  }catch(e){ return new Set(); }
}
function persistSeenActions(code){
  try{
    const arr = Array.from(_seenActionIds).slice(-300);
    localStorage.setItem(SEEN_ACTIONS_PREFIX + String(code||'').toUpperCase(), JSON.stringify(arr));
  }catch(e){}
}

function cacheKey(code){ return STATE_CACHE_PREFIX + String(code||'').toUpperCase(); }
function cacheState(state){
  try{ if(state && state.roomCode) localStorage.setItem(cacheKey(state.roomCode), JSON.stringify(state)); }catch(e){}
}
function loadCachedState(code){
  try{ const raw = localStorage.getItem(cacheKey(code)); if(!raw) return null; return JSON.parse(raw); }catch(e){ return null; }
}

function getState(){ return _state; }
function setState(s){
  _state = Object.assign(defaultState(s?.roomCode||_state?.roomCode||''), s || {});
  // Safety: if a state published by an older master has no votesVisible field,
  // force it to false (results are master-gated, never auto-visible).
  if(s && typeof s.votesVisible !== 'boolean') _state.votesVisible = false;
  cacheState(_state);
  return _state;
}

function loadSession(){
  try{ return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }catch(e){ return null; }
}
function saveSession(sess){ localStorage.setItem(SESSION_KEY, JSON.stringify(sess)); }
function clearSession(){ localStorage.removeItem(SESSION_KEY); }

function makeRoomCode(){
  // Numeric-only code: easy to type by hand on phones, no O/0 or I/1 ambiguity.
  let out = '';
  for(let i=0;i<6;i++) out += Math.floor(Math.random()*10);
  return out;
}

function actionId(){
  return 'a_' + Math.random().toString(36).slice(2,10) + Date.now().toString(36).slice(-4);
}

async function tdbGet(key){
  const res = await fetch(`${TDB}/${encodeURIComponent(key)}?t=${Date.now()}`, {cache:'no-store'});
  if(!res.ok) throw new Error('GET ' + res.status);
  const txt = await res.text();
  if(!txt || txt === 'null' || txt === 'undefined') return null;
  try{ return JSON.parse(txt); }catch(e){ return null; }
}

async function tdbSet(key, value){
  const encoded = encodeURIComponent(JSON.stringify(value));
  const url = `${TDB}/update/?key=${encodeURIComponent(key)}`;
  let lastErr = null;
  // Try POST first, then GET (some networks block cross-origin POST).
  for(const useGet of [false, true]){
    try{
      const opts = useGet
        ? {method:'GET', cache:'no-store'}
        : {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:'value='+encoded, cache:'no-store'};
      const target = useGet ? `${url}&value=${encoded}` : url;
      const res = await fetch(target, opts);
      const txt = await res.text().catch(()=>'');
      if(!res.ok) throw new Error((useGet?'GET':'POST') + ' ' + res.status);
      let data = null;
      try{ data = JSON.parse(txt); }catch(e){}
      if(data && data.status === 1) return true;
      throw new Error((useGet?'GET':'POST') + ' risposta: ' + txt.slice(0,60));
    }catch(e){
      lastErr = e;
    }
  }
  throw lastErr || new Error('Scrittura non riuscita');
}

async function publishState(state){
  const sess = getSession();
  if(!sess || sess.role !== 'master' || !state) return;
  _lastPublishedAt = Date.now();
  await tdbSet(roomKey(sess.roomCode, 'state'), state);
}

async function sendAction(action){
  const sess = getSession();
  if(!sess || !sess.roomCode) return;
  const payloadAction = Object.assign({actionId: actionId(), from: sess.name, ts: Date.now()}, action);
  const key = roomKey(sess.roomCode, 'actions');
  // Single append (with POST->GET fallback inside tdbSet) to respect free-tier write limits.
  const q = await tdbGet(key);
  const arr = Array.isArray(q) ? q : (q && Array.isArray(q.actions) ? q.actions : []);
  if(!arr.some(a => a && a.actionId === payloadAction.actionId)){
    arr.push(payloadAction);
    await tdbSet(key, {actions: arr.slice(-300)});
  }
  _lastSendError = '';
  return;
}

async function pollOnce(){
  const sess = getSession();
  if(!sess || !sess.roomCode) return;
  if(_pollInFlight) return;
  _pollInFlight = true;
  try{
    if(sess.role === 'master'){
      // Read actions queue, apply unseen, publish state.
      const q = await tdbGet(roomKey(sess.roomCode, 'actions'));
      const actions = Array.isArray(q) ? q : (q && Array.isArray(q.actions) ? q.actions : []);
      let changed = false;
      const state = _state || defaultState(sess.roomCode);
      for(const action of actions){
        if(!action || !action.actionId) continue;
        if(_seenActionIds.has(action.actionId)) continue;
        _seenActionIds.add(action.actionId);
        const did = applyAction(state, action);
        if(did) changed = true;
      }
      if(changed || !_state){
        setState(state);
        render();
        try{ await publishState(_state); }catch(e){ setSyncStatus('error','salvataggio'); return; }
      } else if(Date.now() - _lastPublishedAt > 20000){
        try{ await publishState(_state); }catch(e){ setSyncStatus('error','salvataggio'); return; }
      }
      persistSeenActions(sess.roomCode);
      setSyncStatus('ok', 'master', `· ${state.players.length} giocatori in sala`);
    } else {
      // Player: read state published by master.
      const remote = await tdbGet(roomKey(sess.roomCode, 'state'));
      if(remote && typeof remote === 'object' && remote.roomCode){
        const sig = JSON.stringify(remote);
        if(sig !== _lastRemoteSig){
          _lastRemoteSig = sig;
          setState(remote);
          render();
        }
        const meInRoom = (remote.players || []).some(p => p.name.toLowerCase() === sess.name.toLowerCase());
        setSyncStatus('ok', 'player', meInRoom ? '· sei in sala' : '· join in attesa, premi Riprova sincronizzazione');
      } else {
        setSyncStatus('notfound');
      }
    }
  }catch(e){
    console.warn('pollOnce error', e);
    setSyncStatus('error', (e && e.message) ? e.message.slice(0,40) : 'rete');
  }finally{
    _pollInFlight = false;
  }
}

// legacy no-op (pollOnce handles sync now)
async function handlePayload(){}

function setSyncStatus(status, role='', extra=''){
  const ids = ['sync-status','sync-status-master'];
  ids.forEach(id=>{
    const el = document.getElementById(id);
    if(!el) return;
    const isMasterEl = id === 'sync-status-master';
    if(status === 'ok'){
      const warn = (!isMasterEl && _lastSendError) ? ' · ERRORE INVIO: ' + _lastSendError : '';
      el.textContent = 'Sincronizzazione: attiva' + (extra ? ' ' + extra : '') + warn;
      el.style.color = warn ? '#8a3b2e' : '#3f5f52';
    } else if(status === 'notfound' && !isMasterEl){
      el.textContent = 'Stanza non trovata: controlla il codice partita e che il master abbia la pagina aperta.';
      el.style.color = '#8a3b2e';
    } else if(status === 'error'){
      el.textContent = 'Sincronizzazione: problema di connessione' + (extra?` (${extra})`:'') + '. Verifica rete/firewall.';
      el.style.color = '#8a3b2e';
    } else {
      el.textContent = 'Sincronizzazione: in corso...';
      el.style.color = '';
    }
  });
}

function startPolling(){
  stopPolling();
  setSyncStatus('pending');
  pollOnce();
  _pollTimer = setInterval(async () => {
    await pollOnce();
  }, 3000);
}
function stopPolling(){
  if(_pollTimer) { clearInterval(_pollTimer); _pollTimer = null; }
}

function getSession(){ return loadSession(); }
function isMaster(){ const s=getSession(); return s && s.role==='master'; }
function currentPlayerName(){ const s=getSession(); return s && s.role==='player' ? s.name : null; }

function cardById(id){ return SONUIT_CARDS.find(c=>c.id===id); }
function cardLabel(c){ return c ? ((c.title || 'Sonuit') + ' · #' + c.id.slice(1)) : ''; }
function deckIds(){ return SONUIT_CARDS.map(c=>c.id); }

function availableForDraw(state){
  // Cards not used in previous rounds and not drawn in current round
  const drawnThisRound = new Set(state.players.map(p=>p.cardId).filter(Boolean));
  const used = new Set(state.usedCardIds || []);
  return deckIds().filter(id => !used.has(id) && !drawnThisRound.has(id));
}

function availableForMasterPick(state){
  // Cards not extracted by any base user (used across rounds) and not the focused player's own card?
  // Spec: "il master vede ... tutte le carte del deck non estratte da nessun utente base"
  // And master chooses 3 cards from deck forming with extracted card a group of 4.
  const usedByPlayers = new Set((state.usedCardIds||[]));
  // also include current round drawn cards as "estratte da utenti base" (they are)
  state.players.forEach(p=>{ if(p.cardId) usedByPlayers.add(p.cardId); });
  return deckIds().filter(id => !usedByPlayers.has(id));
}

function ensurePlayer(state, name){
  let p = state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
  if(!p){
    p = {name, cardId:null, joinedAt:Date.now()};
    state.players.push(p);
  }
  return p;
}

function removePlayer(state, name){
  state.players = state.players.filter(p=>p.name.toLowerCase()!==name.toLowerCase());
  if(state.selectedPlayerName && state.selectedPlayerName.toLowerCase()===name.toLowerCase()) state.selectedPlayerName = null;
}

/* ---------- Auth ---------- */
function bindAuth(){
  const mBtn = document.getElementById('master-login-btn');
  const pBtn = document.getElementById('player-login-btn');
  if(mBtn) mBtn.addEventListener('click', masterLogin);
  if(pBtn) pBtn.addEventListener('click', playerLogin);
  const pInput = document.getElementById('player-name');
  if(pInput) pInput.addEventListener('keydown', e=>{ if(e.key==='Enter') playerLogin(); });
  const pCode = document.getElementById('player-code');
  if(pCode) pCode.addEventListener('keydown', e=>{ if(e.key==='Enter') playerLogin(); });
  const pass = document.getElementById('master-pass');
  if(pass) pass.addEventListener('keydown', e=>{ if(e.key==='Enter') masterLogin(); });
}

async function masterLogin(){
  const user = (document.getElementById('master-user').value || '').trim();
  const pass = (document.getElementById('master-pass').value || '');
  const err = document.getElementById('master-error');
  err.textContent = '';
  if(user !== 'Claster' || pass !== 'Claster'){
    err.textContent = 'Credenziali non valide. Usa nome utente e password corretti.';
    return;
  }
  const roomCode = makeRoomCode();
  const state = defaultState(roomCode);
  setState(state);
  _seenActionIds = new Set();
  saveSession({role:'master', name:'Claster', roomCode});
  showRoom();
  startPolling();
  try{
    await publishState(state);
  }catch(e){
    console.warn('Initial publish failed', e);
    const box = document.getElementById('start-game-error');
    if(box) box.textContent = 'Connessione alla stanza in corso... (se il problema persiste, controlla la rete/firewall).';
  }
}

async function playerLogin(){
  const name = (document.getElementById('player-name').value || '').trim();
  const roomCode = (document.getElementById('player-code').value || '').trim().toUpperCase();
  const err = document.getElementById('player-error');
  err.textContent = '';
  if(!roomCode){ err.textContent = 'Inserisci il codice partita.'; return; }
  if(!name){ err.textContent = 'Inserisci un nome utente.'; return; }
  if(name.toLowerCase() === 'claster'){ err.textContent = 'Questo nome è riservato al master.'; return; }

  saveSession({role:'player', name, roomCode});
  setState(defaultState(roomCode));
  showRoom();
  startPolling();
  try{
    await sendAction({kind:'join', name});
  }catch(e){
    console.warn('Join send failed, will retry', e);
    _lastSendError = (e && e.message) ? e.message.slice(0,60) : 'invio join';
    setSyncStatus('error', _lastSendError);
    const statusText = document.getElementById('waiting-status-text');
    if(statusText) statusText.textContent = 'Non riesco a contattare la stanza online. Controlla connessione/rete e premi "Riprova sincronizzazione" (il master deve avere la pagina aperta).';
  }
}

function logout(){
  stopPolling();
  clearSession();
  _state = null;
  _lastRemoteSig = '';
  _lastSeenId = '';
  document.getElementById('room-section').classList.add('hidden');
  document.getElementById('auth-section').classList.remove('hidden');
  const mu = document.getElementById('master-user'); if(mu) mu.value='';
  const mp = document.getElementById('master-pass'); if(mp) mp.value='';
  const pn = document.getElementById('player-name'); if(pn) pn.value='';
  const pc = document.getElementById('player-code'); if(pc) pc.value='';
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ---------- Room rendering ---------- */
function showRoom(){
  const sess = getSession();
  if(!sess) return;
  document.getElementById('auth-section').classList.add('hidden');
  document.getElementById('room-section').classList.remove('hidden');
  document.getElementById('room-name').textContent = sess.name;
  document.getElementById('room-role').textContent = sess.role === 'master' ? 'Master' : 'Giocatore';
  const codeEl = document.getElementById('room-code-display');
  if(codeEl) codeEl.textContent = sess.roomCode || '';
  render();
}

let _lastJoinTry = 0;
function maybeAutoJoin(state, sess){
  if(!sess || sess.role !== 'player') return;
  const me = state.players.find(p=>p.name.toLowerCase()===sess.name.toLowerCase());
  if(me) return;
  // only auto-join in lobby (after reset/full reset players need to re-enter)
  if(state.phase !== 'lobby') return;
  const now = Date.now();
  if(now - _lastJoinTry < 12000) return;
  _lastJoinTry = now;
  playerSend({kind:'join', name: sess.name});
}

function render(){
  const state = getState() || defaultState(getSession()?.roomCode || '');
  const sess = getSession();
  if(!sess) return;
  maybeAutoJoin(state, sess);

  const waiting = document.getElementById('waiting-view');
  const playerView = document.getElementById('player-view');
  const masterView = document.getElementById('master-view');
  const tableauSection = document.getElementById('tableau-section');
  const inLobby = state.phase !== 'playing';

  waiting.classList.toggle('hidden', !inLobby);
  playerView.classList.toggle('hidden', !(sess.role === 'player' && !inLobby));
  masterView.classList.toggle('hidden', !(sess.role === 'master' && !inLobby));
  if(tableauSection) tableauSection.classList.toggle('hidden', inLobby);

  if(inLobby){
    renderWaiting(state, sess);
    return;
  }
  const wasRevealed = _lastQuartetRevealed;
  const nowRevealed = !!(state.quartet && state.quartet.revealed);
  if(sess.role === 'player') renderPlayer(state, sess);
  if(sess.role === 'master') renderMaster(state);
  if(nowRevealed && !wasRevealed){
    _lastQuartetRevealed = true;
    const target = document.getElementById(sess.role === 'master' ? 'master-public-board' : 'vote-panel');
    if(target){
      setTimeout(() => { target.scrollIntoView({behavior:'smooth', block:'start'}); }, 60);
    }
  } else if(!nowRevealed){
    _lastQuartetRevealed = false;
  }
  const mcode = document.getElementById('master-room-code-inline');
  if(mcode) mcode.textContent = state.roomCode || sess.roomCode || '';
  renderTableau(state, sess);
}

function renderWaiting(state, sess){
  const list = document.getElementById('waiting-players-list');
  const countPill = document.getElementById('waiting-count-pill');
  const statusText = document.getElementById('waiting-status-text');
  const desc = document.getElementById('waiting-desc');
  const startActions = document.getElementById('master-start-actions');
  const startBtn = document.getElementById('start-game-btn');
  const startErr = document.getElementById('start-game-error');
  const gameStatePill = document.getElementById('game-state-pill');
  if(startErr) startErr.textContent = '';

  countPill.textContent = String(state.players.length);
  if(state.players.length === 0){
    list.innerHTML = '<li class="muted small" style="padding:10px 0;">Nessun giocatore in attesa.</li>';
  } else {
    list.innerHTML = state.players.map(p => `
      <li class="player-row">
        <div>
          <div class="pname">${escapeHtml(p.name)}</div>
          <div class="pstatus">In sala d'attesa</div>
        </div>
        <div style="font-size:12px;color:var(--muted);">Pronto</div>
      </li>`).join('');
  }

  const isMaster = sess.role === 'master';
  startActions.style.display = isMaster ? 'flex' : 'none';
  const codeBox = document.getElementById('master-code-box');
  const codeEl = document.getElementById('waiting-room-code');
  if(codeBox) codeBox.classList.toggle('hidden', !isMaster);
  if(codeEl) codeEl.textContent = state.roomCode || sess.roomCode || '';
  if(startBtn){
    const canStart = state.players.length >= 1;
    startBtn.disabled = !canStart;
    startBtn.textContent = 'Avvia il gioco';
  }

  if(isMaster){
    desc.textContent = 'Condividi il codice partita con i giocatori. Quando siete pronti, avvia la partita.';
    statusText.textContent = state.players.length === 0
      ? 'I giocatori possono entrare usando il codice partita.'
      : `Ci sono ${state.players.length} giocatori in sala. Puoi avviare la partita.`;
    gameStatePill.textContent = state.players.length === 0 ? 'In attesa' : 'Pronta';
  } else {
    desc.textContent = 'Sei in sala d\'attesa. Il master avvierà il gioco a breve.';
    statusText.textContent = 'Il master avvierà il gioco quando tutti i giocatori saranno entrati.';
    gameStatePill.textContent = 'In attesa';
  }
}

function renderPlayer(state, sess){
  const player = state.players.find(p=>p.name.toLowerCase()===sess.name.toLowerCase());
  const area = document.getElementById('player-card-area');
  const display = document.getElementById('player-card-display');
  const placeholder = document.getElementById('player-placeholder');
  const drawBtn = document.getElementById('draw-btn');
  const status = document.getElementById('player-draw-status');
  const note = document.getElementById('player-draw-note');

  if(!player){
    // waiting for master state sync / join acceptance
    const placeholder = document.getElementById('player-placeholder');
    const display = document.getElementById('player-card-display');
    if(placeholder){ placeholder.classList.remove('hidden'); placeholder.innerHTML = '<p style="padding:30px;color:var(--muted);text-align:center;">In attesa di sincronizzazione con la partita...</p>'; }
    if(display){ display.classList.add('hidden'); display.innerHTML=''; }
    return;
  }

  if(player.cardId){
    const card = cardById(player.cardId);
    placeholder.classList.add('hidden');
    display.classList.remove('hidden');
    display.innerHTML = card ? card.browseSvg : '';
    drawBtn.disabled = true;
    drawBtn.textContent = 'Carta estratta';
    status.textContent = 'Estratta';
    status.style.background = 'rgba(63,95,82,.1)';
    status.style.borderColor = 'rgba(63,95,82,.3)';
    status.style.color = '#3f5f52';
    note.textContent = 'Hai già estratto la tua carta per questo round. Solo il master può avviare una nuova estrazione.';
  } else {
    placeholder.classList.remove('hidden');
    display.classList.add('hidden');
    display.innerHTML = '';
    // show back image in placeholder area
    placeholder.innerHTML = `
      <div style="width:min(280px,100%);margin:0 auto;">
        <img src="${SONUIT_BACK}" alt="Dorso carta Sonuit" style="width:100%;height:auto;display:block;border-radius:10px;box-shadow:0 16px 40px rgba(30,24,18,.22);border:1px solid rgba(184,145,79,.3);">
      </div>
      <p style="margin-top:16px;font-size:13px;color:var(--muted);letter-spacing:.06em;">Clicca sul pulsante per estrarre la tua carta</p>`;
    const avail = availableForDraw(state);
    drawBtn.disabled = avail.length === 0;
    drawBtn.textContent = avail.length === 0 ? 'Mazzo esaurito' : 'Estrai la mia carta';
    status.textContent = 'Non estratta';
    status.style.background = '';
    status.style.borderColor = '';
    status.style.color = '';
    note.textContent = avail.length === 0
      ? 'Non ci sono più carte disponibili. Il master deve avviare una nuova estrazione o un reset.'
      : 'L\'estrazione è casuale e senza reimmissione: una carta estratta non può uscire di nuovo nella stessa partita.';
  }

  renderPlayerVote(state, player);
}

function renderPlayerVote(state, player){
  const area = document.getElementById('player-vote-area');
  const result = document.getElementById('player-vote-result');
  const pill = document.getElementById('vote-status-pill');
  const q = state.quartet;
  result.innerHTML = '';

  if(!q || !q.revealed || !q.cardIds || q.cardIds.length !== 4){
    area.innerHTML = '<p class="muted small">Nessuna quaterna mostrata al momento. Attendi che il master riveli le carte.</p>';
    pill.textContent = 'In attesa';
    return;
  }

  const hasVoted = !!state.votes[player.name];
  const pending = state.pendingVotes && state.pendingVotes[player.name];
  pill.textContent = hasVoted ? 'Voto inviato' : (pending ? 'Conferma il voto' : 'Vota ora');

  // Show quartet cards (order stable as composed)
  const cards = q.cardIds.map(id => cardById(id)).filter(Boolean);
  const votedFor = state.votes[player.name];
  const highlight = hasVoted ? votedFor : pending;

  area.innerHTML = `
    <p class="small" style="margin-bottom:14px;color:#4a453f;">Scegli una carta tra queste quattro e premi Conferma. Puoi cambiare selezione finché non confermi.</p>
    <div class="public-board-grid">
      ${cards.map(c => `
        <button class="vote-card ${highlight===c.id?'selected':''}" data-vote="${c.id}" ${hasVoted?'disabled':''}>
          <div class="vote-inner">${c.browseSvg}</div>
          <span class="vote-label">${escapeHtml(cardLabel(c))}</span>
        </button>
      `).join('')}
    </div>
    ${hasVoted
      ? '<p class="form-note" style="margin-top:14px;">Hai votato. Attendi il risultato.</p>'
      : `<div style="margin-top:16px;"><button class="btn btn-solid" id="confirm-vote-btn" type="button" ${pending?'':'disabled'}>Conferma</button>${pending?'':'<p class="form-note" style="margin-top:8px;">Seleziona prima una carta.</p>'}</div>`}
  `;

  area.querySelectorAll('[data-vote]').forEach(btn => {
    btn.onclick = () => {
      const s = getState();
      const me = s && s.players.find(p=>p.name.toLowerCase()===player.name.toLowerCase());
      if(!me || (s.votes && s.votes[me.name])) return;
      playerSend({kind:'selectVote', name: me.name, cardId: btn.getAttribute('data-vote')});
    };
  });
  const confirmBtn = document.getElementById('confirm-vote-btn');
  if(confirmBtn) confirmBtn.onclick = () => {
    const s = getState();
    const me = s && s.players.find(p=>p.name.toLowerCase()===player.name.toLowerCase());
    if(!me || (s.votes && s.votes[me.name])) return;
    if(!(s.pendingVotes && s.pendingVotes[me.name])) return;
    playerSend({kind:'confirmVote', name: me.name});
  };

  // Results are shown to players only when the master decides to show them
  if(state.votesVisible){
    renderVoteResults(state, result, false);
  } else {
    result.innerHTML = `<p class="form-note" style="margin-top:20px;">Il master mostrerà i risultati della votazione a tutti.</p>`;
  }
}

function renderVoteResults(state, container, isMaster){
  const q = state.quartet;
  if(!q || !q.revealed || !q.cardIds || q.cardIds.length !== 4) { container.innerHTML=''; return; }
  const voters = state.players.map(p=>p.name);
  const totalPlayers = voters.length;
  const voteEntries = Object.entries(state.votes).filter(([name])=>voters.includes(name));
  const totalVotes = voteEntries.length;
  if(totalVotes === 0){ container.innerHTML = '<p class="muted small">Nessun voto ancora.</p>'; return; }

  const counts = {};
  q.cardIds.forEach(id=>counts[id]=0);
  voteEntries.forEach(([,cardId])=>{ if(counts[cardId] !== undefined) counts[cardId]++; });

  const allVoted = totalPlayers > 0 && totalVotes >= totalPlayers;
  const max = Math.max(...Object.values(counts));
  const winners = q.cardIds.filter(id=>counts[id]===max && max>0);

  let html = `<div style="padding:20px;background:#f6f1e6;border:1px solid var(--line);">
    <p class="label" style="font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);margin:0 0 10px;font-weight:600;">Risultato votazione</p>
    <p style="margin:0 0 14px;font-size:15px;color:#4a453f;">Voti: <strong>${totalVotes}</strong> / ${totalPlayers}${allVoted ? ' — tutti hanno votato.' : ' — in attesa degli altri.'}</p>`;
  html += '<div style="display:grid;gap:10px;">';
  q.cardIds.forEach(id=>{
    const c = cardById(id);
    const n = counts[id] || 0;
    const pct = totalVotes ? Math.round((n/totalVotes)*100) : 0;
    const isWinner = allVoted && winners.includes(id);
    html += `<div>
      <div style="display:flex;justify-content:space-between;gap:12px;font-size:14px;margin-bottom:4px;">
        <span style="${isWinner?'font-weight:600;color:var(--ink);':''}">${escapeHtml(c?cardLabel(c):id)} ${isWinner?'✦':''}</span>
        <span style="color:var(--muted);">${n} ${n===1?'voto':'voti'}</span>
      </div>
      <div style="height:8px;background:#e6dcc8;border-radius:99px;overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:${isWinner?'#b8914f':'#cfc0a0'};transition:width .3s;"></div>
      </div>
    </div>`;
  });
  html += '</div>';
  if(allVoted){
    const winnerNames = winners.map(id=>cardLabel(cardById(id)) || id).join(', ');
    html += `<p style="margin:16px 0 0;font-size:15px;color:#3f5f52;"><strong>Carta più votata:</strong> ${escapeHtml(winnerNames)}.</p>`;
  }
  if(isMaster){
    const detail = voteEntries.map(([name, cid]) => `<li><strong>${escapeHtml(name)}</strong>: ${escapeHtml(cardLabel(cardById(cid)) || cid)}</li>`).join('');
    html += `<details style="margin-top:14px;"><summary style="cursor:pointer;font-size:13px;color:var(--muted);">Dettaglio voti</summary><ul style="margin:10px 0 0;padding-left:18px;font-size:14px;color:#4a453f;">${detail}</ul></details>`;
  }
  html += '</div>';
  container.innerHTML = html;
}

/* ---------- Master render ---------- */
function renderMaster(state){
  // players list
  const list = document.getElementById('players-list');
  const countPill = document.getElementById('players-count-pill');
  countPill.textContent = String(state.players.length);

  if(state.players.length === 0){
    list.innerHTML = '<li class="muted small" style="padding:10px 0;">Nessun giocatore connesso.</li>';
  } else {
    list.innerHTML = state.players.map(p => {
      const active = state.selectedPlayerName && p.name.toLowerCase() === state.selectedPlayerName.toLowerCase();
      const status = p.cardId ? `Carta estratta: ${escapeHtml(cardLabel(cardById(p.cardId)) || p.cardId)}` : 'Non ha ancora estratto';
      return `<li class="player-row ${active?'active':''}" data-player="${escapeHtml(p.name)}" style="cursor:pointer;">
        <div>
          <div class="pname">${escapeHtml(p.name)}</div>
          <div class="pstatus ${p.cardId?'drawn':''}">${status}</div>
        </div>
        <div style="font-size:12px;color:var(--muted);">${active?'Selezionato':'Seleziona'}</div>
      </li>`;
    }).join('');
    list.querySelectorAll('[data-player]').forEach(row=>{
      row.addEventListener('click', ()=>{
        const name = row.getAttribute('data-player');
        masterApply({kind:'selectPlayer', name});
      });
    });
  }

  // available cards (not extracted by any base user)
  const avail = availableForMasterPick(state);
  const availGrid = document.getElementById('available-cards-grid');
  document.getElementById('available-count-pill').textContent = `${avail.length} carte`;
  const selectedPlayer = state.players.find(p=>p.name.toLowerCase()===(state.selectedPlayerName||'').toLowerCase());
  const quartet = state.quartet || {playerName:null, cardIds:[], revealed:false};
  const quartetIds = new Set(quartet.cardIds || []);

  if(avail.length === 0){
    availGrid.innerHTML = '<p class="muted small">Nessuna carta disponibile.</p>';
  } else {
    availGrid.innerHTML = avail.map(id=>{
      const c = cardById(id);
      const inQuartet = quartetIds.has(id);
      const disabled = !selectedPlayer || !selectedPlayer.cardId || quartet.revealed || (quartetIds.size >= 3 && !inQuartet);
      return `<button class="mini-card ${inQuartet?'selected':''} ${disabled && !inQuartet ?'disabled':''}" data-pick="${id}" ${disabled && !inQuartet ? 'disabled':''} title="${escapeHtml(cardLabel(c))}">
        <div class="mini-inner">${c.browseSvg}</div>
        <span class="mini-name">${escapeHtml(cardLabel(c))}</span>
        ${inQuartet?'<span class="mini-tag">Nella quaterna</span>':''}
      </button>`;
    }).join('');

    availGrid.querySelectorAll('[data-pick]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.getAttribute('data-pick');
        toggleQuartetCard(id);
      });
    });
  }

  renderQuartet(state);
  renderMasterVotes(state);
}

function toggleQuartetCard(cardId){
  const state = getState();
  if(!state) return;
  const sel = state.selectedPlayerName;
  masterApply({kind:'toggleQuartetCard', playerName: sel, cardId});
}

function renderQuartet(state){
  const selectedPlayer = state.players.find(p=>p.name.toLowerCase()===(state.selectedPlayerName||'').toLowerCase());
  const q = state.quartet || {playerName:null, cardIds:[], revealed:false};
  const label = document.getElementById('quartet-target-label');
  const status = document.getElementById('quartet-status-pill');
  const revealBtn = document.getElementById('reveal-quartet-btn');

  if(!selectedPlayer){
    label.textContent = 'Seleziona un giocatore per comporre la sua quaterna.';
    status.textContent = '—';
  } else {
    label.textContent = `Stai componendo la quaterna per ${selectedPlayer.name}.`;
    status.textContent = q.revealed ? 'Rivelata' : 'Bozza';
  }

  // slots
  const slot0 = document.getElementById('slot-0');
  const slot1 = document.getElementById('slot-1');
  const slot2 = document.getElementById('slot-2');
  const slot3 = document.getElementById('slot-3');
  function setSlot(el, cardId, labelText, tag){
    if(cardId){
      const c = cardById(cardId);
      el.className = 'quartet-slot filled';
      el.innerHTML = `${tag?`<span class="slot-tag">${escapeHtml(tag)}</span>`:''}${c ? c.browseSvg : ''}`;
    } else {
      el.className = 'quartet-slot';
      el.innerHTML = `<span class="slot-label">${escapeHtml(labelText)}</span>`;
    }
  }
  const playerCard = selectedPlayer ? selectedPlayer.cardId : null;
  setSlot(slot0, playerCard, 'Carta del giocatore', playerCard ? 'Carta giocatore' : '');
  const picks = (q && q.playerName === (selectedPlayer?selectedPlayer.name:null)) ? (q.cardIds||[]) : [];
  setSlot(slot1, picks[0] || null, 'Scelta master 1', picks[0] ? 'Scelta master' : '');
  setSlot(slot2, picks[1] || null, 'Scelta master 2', picks[1] ? 'Scelta master' : '');
  setSlot(slot3, picks[2] || null, 'Scelta master 3', picks[2] ? 'Scelta master' : '');

  const canReveal = selectedPlayer && playerCard && picks.length === 3 && !q.revealed;
  revealBtn.disabled = !canReveal;
  revealBtn.textContent = q.revealed ? 'Quaterna già rivelata' : 'Mostra la quaterna ai giocatori';

  // master public board
  const board = document.getElementById('master-public-board');
  const grid = document.getElementById('master-public-grid');
  if(q.revealed && q.cardIds && q.cardIds.length === 4){
    board.classList.remove('hidden');
    const allIds = q.cardIds;
    grid.innerHTML = allIds.map(id=>{
      const c = cardById(id);
      const isPlayerCard = id === playerCard;
      return `<div class="vote-card" style="cursor:default;">
        <div class="vote-inner" style="position:relative;">
          ${isPlayerCard ? '<span class="slot-tag" style="position:absolute;top:8px;left:8px;z-index:2;">Carta giocatore</span>' : ''}
          ${c?c.browseSvg:''}
        </div>
        <span class="vote-label">${escapeHtml(c?cardLabel(c):id)}</span>
        <span class="vote-count" id="mcount-${id}"></span>
      </div>`;
    }).join('');
    // counts
    const counts = {};
    allIds.forEach(id=>counts[id]=0);
    Object.entries(state.votes||{}).forEach(([,cid])=>{ if(counts[cid]!==undefined) counts[cid]++; });
    allIds.forEach(id=>{
      const el = document.getElementById('mcount-'+id);
      if(el) el.textContent = (counts[id]||0) + ((counts[id]===1)?' voto':' voti');
    });
  } else {
    board.classList.add('hidden');
    grid.innerHTML = '';
  }
}

function renderMasterVotes(state){
  const container = document.getElementById('master-vote-results');
  renderVoteResults(state, container, true);
  const btn = document.getElementById('vote-visibility-btn');
  if(btn){
    const anyVotes = Object.keys(state.votes||{}).length > 0;
    const visible = !!state.votesVisible;
    btn.classList.toggle('hidden', !anyVotes);
    btn.disabled = !anyVotes;
    btn.textContent = visible ? 'Nascondi i risultati ai giocatori' : 'Mostra i risultati ai giocatori';
  }
}

/* ---------- Tableau ---------- */
const TOTAL_CELLS = 12;
// Stone board: the tableau image (1344x756) with 12 numbered stones.
// Coordinates are stone centers in image pixels.
const TABLEAU_IMG = { w: 1344, h: 756 };
// Pawn rest position at the START label, left of stone 1.
const TABLEAU_START = [97, 356];
const TABLEAU_STONES = {
  1:[203,338], 2:[335,402], 3:[400,518], 4:[542,542], 5:[618,440], 6:[650,310],
  7:[773,238], 8:[883,300], 9:[882,415], 10:[955,510], 11:[1085,473], 12:[1140,388]
};

function getTableauPos(state){
  const n = Number(state.tableauPosition ?? 0);
  if(!isFinite(n)) return 0;
  return Math.min(TOTAL_CELLS, Math.max(0, Math.floor(n)));
}
function tableauPawnGroup(cx, cy, scale){
  return `<g transform="translate(${cx},${cy}) scale(${scale}) translate(-12,0)">
    <circle cx="12" cy="6.5" r="3.5" fill="url(#pawnGrad)" stroke="#7a5220" stroke-width=".8"/>
    <path d="M9 10 C9 10 7.5 12 7 15 L5.5 20 L18.5 20 L17 15 C16.5 12 15 10 15 10 Z" fill="url(#pawnGrad)" stroke="#7a5220" stroke-width=".8"/>
    <ellipse cx="12" cy="20.2" rx="7" ry="1.6" fill="#7a5220" opacity=".35"/>
  </g>`;
}
function tableauSvgMarkup(pos){
  let out = `<svg viewBox="0 0 ${TABLEAU_IMG.w} ${TABLEAU_IMG.h}" role="img" aria-label="Percorso di ${TOTAL_CELLS} pietre">
    <defs>
      <radialGradient id="pawnGrad" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stop-color="#f2d98a"/><stop offset="100%" stop-color="#a06a2a"/>
      </radialGradient>
    </defs>
    <image href="assets/img/tableau.jpg" x="0" y="0" width="${TABLEAU_IMG.w}" height="${TABLEAU_IMG.h}" preserveAspectRatio="xMidYMid meet"/>`;
  if(pos === 0){
    const [x,y] = TABLEAU_START;
    out += `<circle cx="${x}" cy="${y}" r="70" fill="rgba(255,250,239,.08)" stroke="#e8c465" stroke-width="4"/>`;
    out += tableauPawnGroup(x, y-14, 1.7);
  }
  for(let i=1;i<=TOTAL_CELLS;i++){
    const [x,y] = TABLEAU_STONES[i];
    const active = i === pos;
    const visited = i < pos;
    if(visited){
      out += `<circle cx="${x}" cy="${y}" r="62" fill="rgba(232,196,101,.10)" stroke="rgba(232,196,101,.4)" stroke-width="2"/>`;
    }
    if(active){
      out += `<circle cx="${x}" cy="${y}" r="70" fill="rgba(255,250,239,.08)" stroke="#e8c465" stroke-width="4"/>`;
      out += tableauPawnGroup(x, y-14, 1.7);
    }
  }
  out += '</svg>';
  return out;
}
function renderTableau(state, sess){
  const pathEl = document.getElementById('tableau-path');
  if(!pathEl) return;
  const pos = getTableauPos(state);
  pathEl.innerHTML = tableauSvgMarkup(pos);
  const pill = document.getElementById('tableau-pos-pill');
  if(pill) pill.textContent = pos === 0 ? 'Start' : `Casella ${pos} / ${TOTAL_CELLS}`;
  const status = document.getElementById('tableau-status');
  if(status) status.innerHTML = pos === 0 ? 'Il gruppo è allo <strong>start</strong>: il master muove il segnalino di 1–4 caselle.' : `Posizione attuale: <strong>pietra ${pos}</strong> di ${TOTAL_CELLS}.` + (pos >= TOTAL_CELLS ? ' <span style="color:#6e3b3b;">Traguardo raggiunto!</span>' : '');

  const isMaster = sess && sess.role === 'master';
  const controls = document.getElementById('tableau-master-controls');
  if(controls) controls.classList.toggle('hidden', !isMaster);
  document.querySelectorAll('[data-move]').forEach(btn => {
    const step = Number(btn.getAttribute('data-move'));
    btn.disabled = !isMaster || pos >= TOTAL_CELLS || (pos + step > TOTAL_CELLS);
  });
  const resetBtn = document.getElementById('tableau-reset-btn');
  if(resetBtn) resetBtn.disabled = !isMaster;
}

function movePawn(step){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  masterApply({kind:'movePawn', step});
}

function resetTableau(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  masterApply({kind:'tableauReset'});
}

/* ---------- Actions ---------- */
function drawMyCard(){
  const sess = getSession();
  if(!sess || sess.role !== 'player') return;
  const state = getState();
  if(!state) return;
  const player = state.players.find(p=>p.name.toLowerCase()===sess.name.toLowerCase());
  if(!player || player.cardId) return;
  playerSend({kind:'draw', name: sess.name});
}

function toggleVotesVisibility(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  const state = getState();
  if(!state) return;
  masterApply({kind: state.votesVisible ? 'hideVotes' : 'showVotes'});
}

function revealQuartet(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  const state = getState();
  if(!state) return;
  masterApply({kind:'revealQuartet', playerName: state.selectedPlayerName});
}

function clearQuartetPicks(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  const state = getState();
  if(!state) return;
  masterApply({kind:'clearQuartet', playerName: state.selectedPlayerName});
}

function newRoundExtraction(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  masterApply({kind:'newRound'});
}

function fullReset(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  if(!confirm('Reset totale: verranno svuotati giocatori, estrazioni, voti e mazzo. Continuare?')) return;
  masterApply({kind:'fullReset'});
}

/* ---------- Bindings ---------- */
async function masterApply(action){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  const state = getState() || defaultState(sess.roomCode);
  const changed = applyAction(state, action);
  if(changed){
    setState(state);
    render();
    try{ await publishState(state); }catch(e){ console.warn('publish failed', e); }
  }
}

async function playerSend(action){
  // Optimistic local echo: apply immediately so the UI reacts instantly
  // (selection highlight appears right away, before the server confirms).
  const s = getState();
  if(s && action && action.kind === 'selectVote'){
    const me = s.players && s.players.find(p=>p.name.toLowerCase()===String(action.name||'').toLowerCase());
    if(me && !(s.votes && s.votes[me.name])){
      applyAction(s, action);
      render();
    }
  }
  try{
    await sendAction(action);
  }catch(e){
    console.warn('send failed', e);
    _lastSendError = (e && e.message) ? e.message.slice(0,60) : 'invio azione';
    setSyncStatus('error', _lastSendError);
  }
}

function applyAction(state, action){
  if(!action || !action.kind) return false;
  switch(action.kind){
    case 'join': {
      const name = String(action.name||'').trim();
      if(!name || name.toLowerCase()==='claster') return false;
      const existing = state.players.find(p=>p.name.toLowerCase()===name.toLowerCase());
      if(existing) return false;
      state.players.push({name, cardId:null, joinedAt:Date.now()});
      return true;
    }
    case 'start': {
      if(state.phase === 'playing') return false;
      state.phase = 'playing';
      return true;
    }
    case 'draw': {
      const name = String(action.name||'').trim();
      const p = state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(!p || p.cardId) return false;
      const avail = availableForDraw(state);
      if(avail.length === 0) return false;
      const pick = avail[Math.floor(Math.random()*avail.length)];
      p.cardId = pick;
      if(!state.usedCardIds.includes(pick)) state.usedCardIds.push(pick);
      return true;
    }
    case 'vote': {
      const name = String(action.name||'').trim();
      const cardId = String(action.cardId||'');
      const p = state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(!p) return false;
      const q = state.quartet;
      if(!q || !q.revealed || !q.cardIds || !q.cardIds.includes(cardId)) return false;
      if(state.votes[p.name]) return false;
      state.votes[p.name] = cardId;
      return true;
    }
    case 'selectVote': {
      const name = String(action.name||'').trim();
      const cardId = String(action.cardId||'');
      const p = state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(!p) return false;
      const q = state.quartet;
      if(!q || !q.revealed || !q.cardIds || !q.cardIds.includes(cardId)) return false;
      if(state.votes[p.name]) return false;
      if(!state.pendingVotes) state.pendingVotes = {};
      state.pendingVotes[p.name] = cardId;
      return true;
    }
    case 'showVotes': {
      if(!state.quartet || !state.quartet.revealed) return false;
      state.votesVisible = true;
      return true;
    }
    case 'hideVotes': {
      state.votesVisible = false;
      return true;
    }
    case 'confirmVote': {
      const name = String(action.name||'').trim();
      const p = state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
      if(!p) return false;
      if(state.votes[p.name]) return false;
      if(!state.pendingVotes || !state.pendingVotes[p.name]) return false;
      const q = state.quartet;
      const cardId = state.pendingVotes[p.name];
      if(!q || !q.revealed || !q.cardIds || !q.cardIds.includes(cardId)) return false;
      state.votes[p.name] = cardId;
      delete state.pendingVotes[p.name];
      return true;
    }
    case 'selectPlayer': {
      const name = String(action.name||'');
      state.selectedPlayerName = name;
      if(!state.quartet || state.quartet.playerName !== name){
        state.quartet = {playerName: name, cardIds: [], revealed:false, playerCardId:null};
        state.votes = {};
        state.pendingVotes = {};
        state.votesVisible = false;
      }
      return true;
    }
    case 'toggleQuartetCard': {
      const sel = String(action.playerName||'');
      const cardId = String(action.cardId||'');
      const player = state.players.find(p=>p.name.toLowerCase()===sel.toLowerCase());
      if(!player || !player.cardId) return false;
      if(!state.quartet || state.quartet.playerName !== sel) state.quartet = {playerName: sel, cardIds:[], revealed:false, playerCardId:null};
      if(state.quartet.revealed) return false;
      const ids = state.quartet.cardIds || [];
      const idx = ids.indexOf(cardId);
      if(idx >= 0) ids.splice(idx,1);
      else {
        if(ids.length >= 3) return false;
        const usedByPlayers = new Set((state.usedCardIds||[]));
        state.players.forEach(p=>{ if(p.cardId) usedByPlayers.add(p.cardId); });
        if(usedByPlayers.has(cardId)) return false;
        ids.push(cardId);
      }
      state.quartet.cardIds = ids;
      return true;
    }
    case 'revealQuartet': {
      const sel = String(action.playerName||'');
      const player = state.players.find(p=>p.name.toLowerCase()===sel.toLowerCase());
      if(!player || !player.cardId) return false;
      const q = state.quartet;
      if(!q || q.playerName !== sel) return false;
      if(!q.cardIds || q.cardIds.length !== 3) return false;
      const full = shuffle([player.cardId, ...q.cardIds]);
      q.cardIds = full;
      q.revealed = true;
      q.playerCardId = player.cardId;
      state.votes = {};
      state.pendingVotes = {};
      state.votesVisible = false;
      return true;
    }
    case 'clearQuartet': {
      const sel = String(action.playerName||'');
      state.quartet = {playerName: sel, cardIds: [], revealed:false, playerCardId:null};
      state.votes = {};
      state.pendingVotes = {};
      state.votesVisible = false;
      return true;
    }
    case 'newRound': {
      state.players.forEach(p=>{ if(p.cardId && !state.usedCardIds.includes(p.cardId)) state.usedCardIds.push(p.cardId); });
      state.players.forEach(p=>{ p.cardId = null; });
      state.quartet = {playerName: state.selectedPlayerName, cardIds: [], revealed:false, playerCardId:null};
      state.votes = {};
      state.pendingVotes = {};
      state.votesVisible = false;
      state.currentRound = (state.currentRound || 1) + 1;
      return true;
    }
    case 'fullReset': {
      const code = state.roomCode;
      const fresh = defaultState(code);
      // keep players? no, full reset
      Object.keys(state).forEach(k=>delete state[k]);
      Object.assign(state, fresh);
      return true;
    }
    case 'movePawn': {
      const step = Number(action.step||0);
      if(![1,2,3,4].includes(step)) return false;
      const pos = getTableauPos(state);
      if(pos >= TOTAL_CELLS) return false;
      state.tableauPosition = Math.min(TOTAL_CELLS, pos + step);
      return true;
    }
    case 'tableauReset': {
      state.tableauPosition = 0;
      return true;
    }
    default:
      return false;
  }
}

function startGame(){
  const err = document.getElementById('start-game-error');
  if(err) err.textContent = '';
  const state = getState();
  masterApply({kind:'start'});
}

function bindRoom(){
  const logoutBtn = document.getElementById('logout-btn');
  if(logoutBtn) logoutBtn.addEventListener('click', logout);
  const startBtn = document.getElementById('start-game-btn');
  if(startBtn) startBtn.addEventListener('click', startGame);
  const drawBtn = document.getElementById('draw-btn');
  if(drawBtn) drawBtn.addEventListener('click', drawMyCard);
  const revealBtn = document.getElementById('reveal-quartet-btn');
  if(revealBtn) revealBtn.addEventListener('click', revealQuartet);
  const voteVisBtn = document.getElementById('vote-visibility-btn');
  if(voteVisBtn) voteVisBtn.addEventListener('click', toggleVotesVisibility);
  const clearBtn = document.getElementById('clear-quartet-btn');
  if(clearBtn) clearBtn.addEventListener('click', clearQuartetPicks);
  const newRoundBtn = document.getElementById('new-round-btn');
  if(newRoundBtn) newRoundBtn.addEventListener('click', newRoundExtraction);
  const fullResetBtn = document.getElementById('full-reset-btn');
  if(fullResetBtn) fullResetBtn.addEventListener('click', fullReset);

  document.querySelectorAll('[data-move]').forEach(btn => {
    btn.addEventListener('click', () => movePawn(Number(btn.getAttribute('data-move'))));
  });
  const tReset = document.getElementById('tableau-reset-btn');
  if(tReset) tReset.addEventListener('click', resetTableau);
  const retrySync = document.getElementById('retry-sync-btn');
  if(retrySync) retrySync.addEventListener('click', async () => {
    setSyncStatus('pending');
    const sess = getSession();
    if(sess && sess.role === 'player') await playerSend({kind:'join', name: sess.name});
    await pollOnce();
    if(sess && sess.role === 'master') {
      try{ await publishState(getState()); }catch(e){ setSyncStatus('error','salvataggio'); }
    }
  });

  // also allow clicking the back image to draw
  document.addEventListener('click', (e) => {
    const ph = document.getElementById('player-placeholder');
    if(!ph) return;
    if(ph.contains(e.target) && !ph.classList.contains('hidden')){
      drawMyCard();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindAuth();
  bindRoom();
  const sess = getSession();
  if(sess && sess.roomCode){
    _state = loadCachedState(sess.roomCode) || defaultState(sess.roomCode);
    showRoom();
    startPolling();
    if(sess.role === 'player'){
      // ask master for current state / ensure joined
      setTimeout(()=>{ playerSend({kind:'join', name: sess.name}); }, 400);
    } else if(sess.role === 'master'){
      _seenActionIds = loadSeenActions(sess.roomCode);
      // republish cached/current state so players can resync
      setTimeout(()=>{ publishState(getState()).catch(()=>{}); }, 400);
    }
  }
});
