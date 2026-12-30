# Sonuit

Sito statico del progetto **Sonuit** — gioco cooperativo di improvvisazione musicale basato su un mazzo di carte evocative.

## Pagine

- `index.html` — storia e introduzione al gioco
- `regole.html` — regole, turni, punteggio
- `mazzo.html` — sfoglia l'intero mazzo (26 carte pittoriche)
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

- 30 caselle numerate sull'immagine `assets/img/tableau.jpg`, segnalino sulla casella 1
- Solo il master può muovere il segnalino di 1-4 caselle al termine di ogni round

## Immagini e diritti

- Dorso: `assets/img/dorso.jpg`
- Tableau: `assets/img/tableau.jpg`
- Fronte delle 26 carte: `assets/cards/c01.jpg` … `c26.jpg`, ridimensionate da immagini fornite per l'uso didattico del progetto.
- **Nota:** l'uso didattico non equivale automaticamente a licenza d'uso. Prima della diffusione pubblica, verificare la licenza di ciascuna opera (molte sono di pubblico dominio, come Turner, Church, Bierstadt, Sohlberg, Kuindzhi, Innes, Knight, Stokes; per opere moderne controllare autore/diritti o sostituirle con immagini CC0/pubblico dominio).

## Pubblicazione

Il progetto è pronto per GitHub Pages (sito statico): la cartella da pubblicare è la radice del repository.
