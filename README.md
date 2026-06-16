# AstaMania

## Descrizione
Progetto universitario sviluppato per il corso di Programmazione Web.

AstaMania è un'applicazione web full-stack per la gestione di un sistema di aste online.  
Gli utenti possono registrarsi, autenticarsi, creare aste, fare offerte e consultare i dettagli delle aste e degli utenti.

## Funzionalità principali
- Registrazione e autenticazione utenti
- Creazione, modifica ed eliminazione di aste (solo da parte del proprietario)
- Ricerca e visualizzazione delle aste attive e scadute
- Sistema di offerte con validazione (solo offerte superiori e prima della scadenza)
- Storico delle offerte per ogni asta
- Profilo utenti con aste vinte

## Architettura
- Backend: Node.js / Express
- Frontend: HTML, CSS, JavaScript
- Database: MongoDB

## Avvio del progetto
Per avviare il progetto tramite Docker:

```bash
docker-compose up --build
