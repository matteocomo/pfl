# Pomarance Football League

## Configurazione Firebase e pubblicazione

Il pannello usa `firebase-config.local.js`, un file locale escluso da Git che
definisce `window.PFLFirebaseConfig`. Per pubblicare il sito, il repository deve
avere un secret GitHub Actions chiamato `FIREBASE_CONFIG` contenente l'intero
file e GitHub Pages deve usare GitHub Actions come sorgente. Il workflow
`.github/workflows/pages.yml` inserisce la configurazione nel sito pubblicato.

La configurazione web rimane visibile ai visitatori: la protezione dei dati
dipende dalle restrizioni della chiave, da Firebase Authentication e dalle
Firestore Security Rules pubblicate. Rimuovere il file dal repository non lo
elimina dai commit precedenti.
