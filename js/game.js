/**
 * Sonuit room game logic.
 * Storage key holds the shared room state. Since the site is static (no backend),
 * multi-user works across tabs/windows of the same browser/origin using localStorage + storage events.
 * This is documented in the UI.
 */
const STORE_KEY = 'sonuit_room_v1';
const SESSION_KEY = 'sonuit_session_v1';

function defaultState(){
  return {
    version: 2,
    phase: 'lobby', // lobby | playing
    players: [], // {name, cardId, joinedAt}
    usedCardIds: [], // cards extracted by players across rounds (no re-entry in new extraction)
    currentRound: 1,
    selectedPlayerName: null, // master focus
    quartet: { playerName: null, cardIds: [], revealed: false },
    votes: {}, // playerName -> cardId
    tableauPosition: 1,
    updatedAt: Date.now()
  };
}

function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultState(), parsed);
  }catch(e){
    return defaultState();
  }
}
function saveState(state){
  state.updatedAt = Date.now();
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}
function resetState(){
  const s = defaultState();
  saveState(s);
  return s;
}

function loadSession(){
  try{ return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }catch(e){ return null; }
}
function saveSession(sess){ localStorage.setItem(SESSION_KEY, JSON.stringify(sess)); }
function clearSession(){ localStorage.removeItem(SESSION_KEY); }

function getSession(){ return loadSession(); }
function isMaster(){ const s=getSession(); return s && s.role==='master'; }
function currentPlayerName(){ const s=getSession(); return s && s.role==='player' ? s.name : null; }

function cardById(id){ return SONUIT_CARDS.find(c=>c.id===id); }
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
  const pass = document.getElementById('master-pass');
  if(pass) pass.addEventListener('keydown', e=>{ if(e.key==='Enter') masterLogin(); });
}

function masterLogin(){
  const user = (document.getElementById('master-user').value || '').trim();
  const pass = (document.getElementById('master-pass').value || '');
  const err = document.getElementById('master-error');
  err.textContent = '';
  if(user !== 'Claster' || pass !== 'Claster'){
    err.textContent = 'Credenziali non valide. Usa nome utente e password corretti.';
    return;
  }
  saveSession({role:'master', name:'Claster'});
  showRoom();
}

function playerLogin(){
  const name = (document.getElementById('player-name').value || '').trim();
  const err = document.getElementById('player-error');
  err.textContent = '';
  if(!name){ err.textContent = 'Inserisci un nome utente.'; return; }
  if(name.toLowerCase() === 'claster'){ err.textContent = 'Questo nome è riservato al master.'; return; }
  const state = loadState();
  const existing = state.players.find(p=>p.name.toLowerCase()===name.toLowerCase());
  if(!existing && state.players.length >= 6){
    err.textContent = 'La stanza è piena (massimo 6 giocatori).';
    return;
  }
  ensurePlayer(state, name);
  // keep selected player if master had one
  saveState(state);
  saveSession({role:'player', name: existing ? existing.name : name});
  showRoom();
}

function logout(){
  const sess = getSession();
  // keep player in room list (their draw remains) but clear session
  clearSession();
  document.getElementById('room-section').classList.add('hidden');
  document.getElementById('auth-section').classList.remove('hidden');
  document.getElementById('master-user').value = '';
  document.getElementById('master-pass').value = '';
  document.getElementById('player-name').value = '';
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
  render();
}

function render(){
  const state = loadState();
  const sess = getSession();
  if(!sess) return;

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
  if(sess.role === 'player') renderPlayer(state, sess);
  if(sess.role === 'master') renderMaster(state);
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

  countPill.textContent = `${state.players.length} / 6`;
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
  if(startBtn){
    const canStart = state.players.length >= 2 && state.players.length <= 6;
    startBtn.disabled = !canStart;
    startBtn.textContent = canStart ? 'Avvia il gioco' : `Avvia il gioco (minimo 2 giocatori)`;
  }

  if(isMaster){
    desc.textContent = 'I giocatori stanno entrando. Quando siete pronti, avvia la partita.';
    statusText.textContent = state.players.length < 2
      ? 'Attendi almeno 2 giocatori per poter avviare il gioco.'
      : `Ci sono ${state.players.length} giocatori in sala. Puoi avviare la partita.`;
    gameStatePill.textContent = state.players.length < 2 ? 'In attesa' : 'Pronta';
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
    // player was removed by reset; re-add
    const s = loadState();
    ensurePlayer(s, sess.name);
    saveState(s);
    return render();
  }

  if(player.cardId){
    const card = cardById(player.cardId);
    placeholder.classList.add('hidden');
    display.classList.remove('hidden');
    display.innerHTML = card ? card.svg : '';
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
  pill.textContent = hasVoted ? 'Voto inviato' : 'Vota ora';

  // Show quartet cards (shuffled visually? keep order stable but was composed; reveal in stored order which is fine)
  const cards = q.cardIds.map(id => cardById(id)).filter(Boolean);
  const votedFor = state.votes[player.name];

  area.innerHTML = `
    <p class="small" style="margin-bottom:14px;color:#4a453f;">Scegli una carta tra queste quattro. Il tuo voto è visibile nel riepilogo dopo l'invio.</p>
    <div class="public-board-grid">
      ${cards.map(c => `
        <button class="vote-card ${votedFor===c.id?'selected':''}" data-vote="${c.id}" ${hasVoted?'disabled':''}>
          <div class="vote-inner">${c.svg}</div>
          <span class="vote-label">${escapeHtml(c.title)}</span>
        </button>
      `).join('')}
    </div>
    ${hasVoted ? '<p class="form-note" style="margin-top:14px;">Hai votato. Attendi il risultato.</p>' : ''}
  `;

  area.querySelectorAll('[data-vote]').forEach(btn => {
    btn.onclick = () => {
      const s = loadState();
      const me = s.players.find(p=>p.name.toLowerCase()===player.name.toLowerCase());
      if(!me || s.votes[me.name]) return;
      s.votes[me.name] = btn.getAttribute('data-vote');
      saveState(s);
      render();
    };
  });

  // Show results if all base players who are in room have voted (and at least 2) or master revealed? we show running tally to everyone after vote
  renderVoteResults(state, result, false);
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
        <span style="${isWinner?'font-weight:600;color:var(--ink);':''}">${escapeHtml(c?c.title:id)} ${isWinner?'✦':''}</span>
        <span style="color:var(--muted);">${n} ${n===1?'voto':'voti'}</span>
      </div>
      <div style="height:8px;background:#e6dcc8;border-radius:99px;overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:${isWinner?'#b8914f':'#cfc0a0'};transition:width .3s;"></div>
      </div>
    </div>`;
  });
  html += '</div>';
  if(allVoted){
    const winnerNames = winners.map(id=>cardById(id)?.title || id).join(', ');
    html += `<p style="margin:16px 0 0;font-size:15px;color:#3f5f52;"><strong>Carta più votata:</strong> ${escapeHtml(winnerNames)}.</p>`;
  }
  if(isMaster){
    const detail = voteEntries.map(([name, cid]) => `<li><strong>${escapeHtml(name)}</strong>: ${escapeHtml(cardById(cid)?.title || cid)}</li>`).join('');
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
  countPill.textContent = `${state.players.length} / 6`;

  if(state.players.length === 0){
    list.innerHTML = '<li class="muted small" style="padding:10px 0;">Nessun giocatore connesso.</li>';
  } else {
    list.innerHTML = state.players.map(p => {
      const active = state.selectedPlayerName && p.name.toLowerCase() === state.selectedPlayerName.toLowerCase();
      const status = p.cardId ? `Carta estratta: ${escapeHtml(cardById(p.cardId)?.title || p.cardId)}` : 'Non ha ancora estratto';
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
        const s = loadState();
        s.selectedPlayerName = row.getAttribute('data-player');
        // reset quartet draft when switching player (keep if same)
        if(!s.quartet || s.quartet.playerName !== s.selectedPlayerName){
          s.quartet = {playerName: s.selectedPlayerName, cardIds: [], revealed:false};
          s.votes = {};
        }
        saveState(s);
        render();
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
      return `<button class="mini-card ${inQuartet?'selected':''} ${disabled && !inQuartet ?'disabled':''}" data-pick="${id}" ${disabled && !inQuartet ? 'disabled':''} title="${escapeHtml(c.title)}">
        <div class="mini-inner">${c.svg}</div>
        <span class="mini-name">${escapeHtml(c.title)}</span>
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
  const state = loadState();
  const sel = state.selectedPlayerName;
  const player = state.players.find(p=>p.name.toLowerCase()===(sel||'').toLowerCase());
  if(!player || !player.cardId) return;
  if(!state.quartet || state.quartet.playerName !== sel) state.quartet = {playerName: sel, cardIds:[], revealed:false};
  if(state.quartet.revealed) return;
  const ids = state.quartet.cardIds || [];
  const idx = ids.indexOf(cardId);
  if(idx >= 0) ids.splice(idx,1);
  else {
    if(ids.length >= 3) return;
    // cannot pick a card drawn by base users
    const usedByPlayers = new Set((state.usedCardIds||[]));
    state.players.forEach(p=>{ if(p.cardId) usedByPlayers.add(p.cardId); });
    if(usedByPlayers.has(cardId)) return;
    ids.push(cardId);
  }
  state.quartet.cardIds = ids;
  saveState(state);
  render();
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
      el.innerHTML = `${tag?`<span class="slot-tag">${escapeHtml(tag)}</span>`:''}${c ? c.svg : ''}`;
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
          ${c?c.svg:''}
        </div>
        <span class="vote-label">${escapeHtml(c?c.title:id)}</span>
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
}

/* ---------- Tableau ---------- */
const TOTAL_CELLS = 30;
function getTableauPos(state){
  const n = Number(state.tableauPosition || 1);
  return Math.min(TOTAL_CELLS, Math.max(1, isFinite(n) ? n : 1));
}
function milestoneLabel(n){
  const map = {1:'Partenza', 5:'Ascolto', 10:'Eco', 15:'Intreccio', 20:'Armonia', 25:'Volo', 30:'Traguardo'};
  return map[n] || '';
}
function pawnSvg(){
  return `<svg class="pawn" viewBox="0 0 24 24" aria-label="Segnalino" role="img">
    <defs><radialGradient id="pg" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#f2d98a"/><stop offset="100%" stop-color="#a06a2a"/></radialGradient></defs>
    <circle cx="12" cy="6.5" r="3.5" fill="url(#pg)" stroke="#7a5220" stroke-width=".6"/>
    <path d="M9 10 C9 10 7.5 12 7 15 L5.5 20 L18.5 20 L17 15 C16.5 12 15 10 15 10 Z" fill="url(#pg)" stroke="#7a5220" stroke-width=".6"/>
    <ellipse cx="12" cy="20.2" rx="7" ry="1.6" fill="#7a5220" opacity=".35"/>
  </svg>`;
}
function renderTableau(state, sess){
  const pathEl = document.getElementById('tableau-path');
  if(!pathEl) return;
  const pos = getTableauPos(state);
  let html = '';
  for(let i=1;i<=TOTAL_CELLS;i++){
    const active = i === pos;
    const start = i === 1;
    const end = i === TOTAL_CELLS;
    const milestone = [5,10,15,20,25].includes(i);
    const label = milestoneLabel(i);
    const classes = ['tableau-cell', start?'start':'', end?'end':'', milestone?'milestone':'', active?'active':''].filter(Boolean).join(' ');
    html += `<div class="${classes}" ${active?'aria-current="true"':''}>
      <span class="cell-num">${i}</span>
      ${label ? `<span style="font-size:8px;letter-spacing:.06em;text-transform:uppercase;color:#8a7a60;margin-top:2px;text-align:center;line-height:1.2;">${label}</span>` : '<span style="height:10px;"></span>'}
      ${active ? pawnSvg() : '<span style="height:28px;margin-top:6px;display:block;"></span>'}
    </div>`;
  }
  pathEl.innerHTML = html;
  const pill = document.getElementById('tableau-pos-pill');
  if(pill) pill.textContent = `Casella ${pos} / ${TOTAL_CELLS}`;
  const status = document.getElementById('tableau-status');
  if(status) status.innerHTML = `Posizione attuale: <strong>casella ${pos}</strong> di ${TOTAL_CELLS}.` + (pos >= TOTAL_CELLS ? ' <span style="color:#6e3b3b;">Traguardo raggiunto!</span>' : '');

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
  const state = loadState();
  const pos = getTableauPos(state);
  if(pos >= TOTAL_CELLS) return;
  state.tableauPosition = Math.min(TOTAL_CELLS, pos + step);
  saveState(state);
  render();
}

function resetTableau(){
  const sess = getSession();
  if(!sess || sess.role !== 'master') return;
  const state = loadState();
  state.tableauPosition = 1;
  saveState(state);
  render();
}

/* ---------- Actions ---------- */
function drawMyCard(){
  const sess = getSession();
  if(!sess || sess.role !== 'player') return;
  const state = loadState();
  const player = state.players.find(p=>p.name.toLowerCase()===sess.name.toLowerCase());
  if(!player || player.cardId) return;
  const avail = availableForDraw(state);
  if(avail.length === 0) { render(); return; }
  const pick = avail[Math.floor(Math.random()*avail.length)];
  player.cardId = pick;
  // mark as used across rounds
  if(!state.usedCardIds.includes(pick)) state.usedCardIds.push(pick);
  saveState(state);
  render();
}

function revealQuartet(){
  const state = loadState();
  const sel = state.selectedPlayerName;
  const player = state.players.find(p=>p.name.toLowerCase()===(sel||'').toLowerCase());
  if(!player || !player.cardId) return;
  const q = state.quartet;
  if(!q || q.playerName !== sel) return;
  if(!q.cardIds || q.cardIds.length !== 3) return;
  // compose full quartet: player card + 3 master picks, shuffle for display fairness
  const full = shuffle([player.cardId, ...q.cardIds]);
  q.cardIds = full;
  q.revealed = true;
  q.playerCardId = player.cardId; // keep truth for master
  state.votes = {}; // reset votes for this revealed quartet
  saveState(state);
  render();
}

function clearQuartetPicks(){
  const state = loadState();
  const sel = state.selectedPlayerName;
  if(!sel) return;
  state.quartet = {playerName: sel, cardIds: [], revealed:false};
  state.votes = {};
  saveState(state);
  render();
}

function newRoundExtraction(){
  // "Terminati gli utenti base, il master resetta l'estrazione. Nella nuova estrazione non possono riuscire le carte già estratte dagli utenti base."
  // So: clear players' current cardId (so they can draw again) BUT keep usedCardIds (cards already extracted by base users in previous rounds remain excluded).
  // Also clear quartet/votes.
  const state = loadState();
  // Make sure current drawn cards are in usedCardIds (they should already be)
  state.players.forEach(p=>{ if(p.cardId && !state.usedCardIds.includes(p.cardId)) state.usedCardIds.push(p.cardId); });
  state.players.forEach(p=>{ p.cardId = null; });
  state.quartet = {playerName: state.selectedPlayerName, cardIds: [], revealed:false};
  state.votes = {};
  state.currentRound = (state.currentRound || 1) + 1;
  saveState(state);
  render();
}

function fullReset(){
  if(!confirm('Reset totale: verranno svuotati giocatori, estrazioni, voti e mazzo. Continuare?')) return;
  resetState();
  render();
}

/* ---------- Bindings ---------- */
function startGame(){
  const state = loadState();
  const err = document.getElementById('start-game-error');
  if(err) err.textContent = '';
  if(state.players.length < 2){
    if(err) err.textContent = 'Servono almeno 2 giocatori per avviare il gioco.';
    return;
  }
  if(state.players.length > 6){
    if(err) err.textContent = 'Massimo 6 giocatori.';
    return;
  }
  state.phase = 'playing';
  saveState(state);
  render();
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

  // also allow clicking the back image to draw
  document.addEventListener('click', (e) => {
    const ph = document.getElementById('player-placeholder');
    if(!ph) return;
    if(ph.contains(e.target) && !ph.classList.contains('hidden')){
      drawMyCard();
    }
  });
}

window.addEventListener('storage', (e) => {
  if(e.key === STORE_KEY){
    const sess = getSession();
    if(sess) render();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  bindAuth();
  bindRoom();
  const sess = getSession();
  if(sess){
    // if player session but room was reset and player missing, re-add on login only; just show
    showRoom();
  }
});
