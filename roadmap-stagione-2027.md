# PFL — Roadmap stagione 2027

Piano di lavoro proposto per arrivare alla prossima stagione, prevista a
maggio 2027. Le date sono indicative: priorità, funzionalità e regole
andranno definite insieme durante lo sviluppo.

## Obiettivo

Conservare l'identità visiva scura e oro della PFL, curando meglio
accessibilità, leggibilità e dettagli su telefono e desktop. Affiancare al
torneo tre novità: un pannello amministrativo, le notifiche e il FantaPFL,
usando Firebase come backend.

## Punto di partenza

- La home è una pagina di attesa per il 2027, con collegamento al sito 2026.
- Il sito 2026 e un archivio locale dei dati della stagione sono già presenti.
- Esiste una prima versione del pannello per risultati, giocatori e squadre;
  la scheda fantacalcio è ancora un'anteprima.
- Sono presenti un'integrazione iniziale con Firebase Authentication e
  Firestore, regole di sicurezza e una modalità di prova locale. Prima di
  estenderle occorre verificarne funzionamento e copertura.

## Ordine dei lavori

### 1. Dicembre — Direzione e pagina di attesa

- Definire questo piano e rifinire la home provvisoria, senza perdere il
  collegamento all'edizione 2026.
- Rivedere insieme contenuti, priorità e dettagli grafici, partendo dai colori
  e dalla UI attuali.
- Stabilire cosa deve essere pronto per il lancio e cosa può arrivare dopo.

### 2. Gennaio — Fondamenta e dati

- Definire struttura della stagione 2027, ruoli e flussi di aggiornamento.
- Verificare configurazione Firebase, regole Firestore, accessi e gestione
  degli errori; prevedere ambienti di prova e produzione separati.
- Pianificare conservazione e migrazione dei dati 2026, senza alterare
  l'archivio esistente. Stabilire backup e ripristino.
- Definire una base grafica coerente, responsive e accessibile.

### 3. Febbraio — Pannello amministrativo

- Consolidare accesso e autorizzazioni per organizzatori e operatori.
- Gestire stagione, squadre, giocatori, calendario, risultati e statistiche
  secondo i flussi concordati.
- Curare l'uso da telefono sul campo, conferme, validazione e feedback sugli
  errori. Valutare gli aggiornamenti live del tabellino.
- Testare i permessi e verificare che le modifiche arrivino correttamente
  alle pagine pubbliche.

### 4. Marzo — Notifiche

- Definire destinatari, canali, consenso e preferenze prima di implementare
  l'invio; valutare Firebase Cloud Messaging in base ai dispositivi supportati.
- Considerare notifiche per gol, fine partita e prossime giornate, evitando
  duplicati e invii indesiderati.
- Verificare permessi, revoca, comportamento sui dispositivi supportati e
  funzionamento anche quando le notifiche non sono abilitate.

### 5. Marzo–aprile — FantaPFL

- Concordare regolamento, partecipazione, rose, formazioni, scadenze,
  voti, bonus/malus e calcolo della classifica prima dello sviluppo.
- Riutilizzare i dati ufficiali del torneo, distinguendo le correzioni
  amministrative dai risultati già calcolati.
- Realizzare e testare i flussi concordati, inclusi casi limite, permessi e
  correzioni dei risultati.

### 6. Aprile–maggio — Rifinitura e lancio

- Completare le pagine pubbliche 2027 e collegarle ai dati verificati.
- Provare i flussi completi su mobile e desktop, con attenzione ad
  accessibilità, sicurezza, prestazioni e disponibilità del servizio.
- Preparare dati reali, backup, istruzioni per gli operatori e un piano di
  ripristino; effettuare una prova generale prima del lancio.

## Decisioni da prendere insieme

- Data effettiva di inizio, calendario e dati iniziali del 2027.
- Operazioni e permessi specifici dei diversi ruoli amministrativi.
- Eventi, canali e destinatari delle notifiche, oltre alle preferenze utente.
- Regolamento e meccaniche del FantaPFL.
- Contenuti e struttura definitivi delle pagine pubbliche.
- Costi, limiti e servizi Firebase necessari in base all'utilizzo previsto.

## Criteri per il lancio

Accesso amministrativo protetto, dati verificati e recuperabili, flussi
principali provati, errori comprensibili e archivio 2026 ancora consultabile.
Notifiche e FantaPFL vanno pubblicati solo dopo averne concordato le regole e
verificato il funzionamento end-to-end.
