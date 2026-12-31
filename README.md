# Sonuit

Sito statico del progetto **Sonuit** — gioco cooperativo di improvvisazione musicale basato su un mazzo di carte evocative.

## Pagine

- `index.html` — storia e introduzione al gioco
- `regole.html` — regole, turni, punteggio
- `mazzo.html` — sfoglia l'intero mazzo (52 carte pittoriche in formato orizzontale, solo fronte) e i crediti immagini
- `gioca.html` — stanza multiutente (master/giocatori), estrazione, quaterna, voto e tableau integrato

## Stanza di gioco (pagina Gioca)

Sincronizzazione multi-dispositivo tramite codice partita numerico a 6 cifre (stato condiviso su `textdb.online`, master autorità: i giocatori inviano azioni, il master applica e pubblica lo stato; la pagina del master deve restare aperta).

- **Master**: username `Claster`, password `Claster`
- **Giocatori base**: solo nome utente (minimo 2, massimo 6)
- Ogni giocatore estrae una carta segreta (senza reimmissione nella partita)
- Il master vede le carte estratte e le carte disponibili, compone la quaterna (carta giocatore + 3 carte dal mazzo) e la rivela
- I giocatori votano una carta della quaterna; i risultati vengono mostrati a tutti
- Il master può passare alla quaterna di un altro giocatore
- "Nuova estrazione": resetta le estrazioni del round ma mantiene escluse le carte già estratte nei round precedenti
- "Reset totale": svuota stanza e mazzo

## Tableau

- Immagine `assets/img/tableau.jpg` (percorso a serpentina di 12 pietre numerate, fornita per il progetto), segnalino allo start (accanto alla pietra 1); il traguardo è la pietra 12
- Solo il master può muovere il segnalino di 1-4 caselle al termine di ogni round

## Immagini e diritti

- Dorso: `assets/img/dorso.jpg`
- Fronte delle 52 carte: `assets/cards/c01.jpg` … `c52.jpg`. Ogni carta riporta solo autore e anno (quando noti): nessun titolo o descrizione che possa influenzare i giocatori. I titoli delle opere e le fonti compaiono solo nella sezione **Crediti immagini** di `mazzo.html`.
- Carte `c01`–`c26` e `c35`–`c39`: immagini fornite per l'uso didattico del progetto, ridimensionate e convertite in JPEG. Per 3 immagini (c12, c22, c26) l'attribuzione non è ancora confermata; per `c35` (Hermann Hendrich), `c37` (Wassily Kandinsky) e `c39` (Karl Nordström) opera e anno non sono ancora verificati.
- Carte `c27`–`c34` e `c40`–`c52`: 21 opere verificate di pubblico dominio / CC0 (Monet, Whistler, Hokusai, Redon, Inness, Homer, Signac, Corot), scaricate da Wikimedia Commons e creditate con fonte e licenza in `mazzo.html`. Il mazzo completo (52 carte) è pronto per il gioco: anche con 6 giocatori servono solo 24 carte per un round (6 estrazioni + 18 per le quaterne).
- **Nota:** l'uso didattico non equivale automaticamente a licenza d'uso. Prima della diffusione pubblica, verificare la licenza delle opere delle carte `c01`–`c26` (molte sono di pubblico dominio, come Turner, Church, Bierstadt, Sohlberg, Kuindzhi, Innes, Knight, Stokes; per opere moderne controllare autore/diritti o sostituirle con immagini CC0/pubblico dominio).

## Pubblicazione

Il progetto è pronto per GitHub Pages (sito statico): la cartella da pubblicare è la radice del repository.
