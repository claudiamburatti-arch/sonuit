# Sonuit

Sito statico del progetto **Sonuit** — gioco cooperativo di improvvisazione musicale basato su un mazzo di carte evocative.

## Pagine

- `index.html` — storia e introduzione al gioco
- `regole.html` — regole, turni, punteggio
- `mazzo.html` — sfoglia l'intero mazzo (fronte carte)
- `gioca.html` — generatore casuale senza reimmissione + stanza multiutente (master/giocatori)
- `tableau.html` — tableau di 30 caselle con segnalino controllato dal master

## Stanza di gioco (pagina Gioca)

Modalità pensata per uso locale/in aula (sito statico, nessun backend): lo stato è salvato nel `localStorage` del browser. Per più utenti sullo stesso dispositivo, aprire la pagina in più schede/finestre.

- **Master**: username `Claster`, password `Claster`
- **Giocatori base**: solo nome utente (minimo 2, massimo 6)
- Ogni giocatore estrae una carta segreta (senza reimmissione nella partita)
- Il master vede le carte estratte e le carte disponibili, compone la quaterna (carta giocatore + 3 carte dal mazzo) e la rivela
- I giocatori votano una carta della quaterna; i risultati vengono mostrati a tutti
- Il master può passare alla quaterna di un altro giocatore
- "Nuova estrazione": resetta le estrazioni del round ma mantiene escluse le carte già estratte nei round precedenti
- "Reset totale": svuota stanza e mazzo

## Tableau

- 30 caselle, segnalino sulla casella 1
- Solo il master (Claster / Claster) può muovere il segnalino di 1-4 caselle al termine di ogni round

## Pubblicazione

Il progetto è pronto per GitHub Pages (sito statico). La cartella da pubblicare è `sonuit-site/`.
