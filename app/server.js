const express = require('express');
const session = require('express-session');
const {connect2db} = require('./db.js');
const {ObjectId} = require('mongodb');
const verificaAuthUtente = require('./verificaAuthUtente.js');

const app = express();

app.use(session({
    secret: 'segreto',
    resave: false,
    saveUninitialized: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.redirect('/pagine/home.html');
});

//Gestione caricamento dinamico della navbar
app.get('/api/navbar', (req, res) => {
    if(req.session.user){
        return res.send(`
            <a href="/pagine/home.html">Home</a>
            <a href="/pagine/aste.html">Aste</a>
            <a href="/pagine/mie_aste.html">Le mie Aste</a>
            <a href="/pagine/crea_asta.html">Crea Asta</a>
            <a href="/pagine/elenco_utenti.html">Utenti</a>
            <a href="/pagine/profilo.html">Profilo</a>
            <a href="/logout" id="logoutLink">Esci</a>`);
    }
    else{
        return res.send(`
        <a href="/pagine/home.html">Home</a>
        <a href="/pagine/aste.html">Aste</a>
        <a href="/pagine/elenco_utenti.html">Utenti</a>
        <a href="/pagine/login.html">Accedi</a>
        <a href="/pagine/registrazione.html">Registrati</a>`);
    }
});

//Registrazione di un nuovo utente
app.post('/api/auth/signup', async (req, res) => {
    try{
        const {username, nome, cognome, password} = req.body;
        const db = await connect2db();
        const utenteEsistente = await db.collection('utenti').findOne({username: username});
        if(utenteEsistente){
            return res.status(400).send('Utente già registrato!');
        }
        else{
            const nuovoUtente = {username, nome, cognome, password};
            await db.collection('utenti').insertOne(nuovoUtente);
            return res.status(200).send('Registrazione avvenuta con successo!');
        }
    }
    catch(err){
        console.log(err);
        return res.status(500).send('Errore durante la registrazione!');
    }
});

//Login di un utente
app.post('/api/auth/signin', async (req, res) => {
    try{
        const db = await connect2db();
        const {username, password} = req.body;
        const utente = await db.collection('utenti').findOne({username: username});

        if(!utente || utente.password !== password){
            return res.status(400).send('Credenziali non valide!');
        }

        req.session.user=username;
        return res.status(200).send();
    }
    catch(err){
        console.log(err);
        return res.status(500).send('Errore durante il login!');
    }
});

//Restituisce le informazioni dell'utente autenticato
app.get('/api/whoami', verificaAuthUtente, async (req, res) => {
    try{
        const db = await connect2db();
        const utente = await db.collection('utenti').findOne({username: req.session.user});
        
        return res.status(200).json({username: utente.username, nome: utente.nome, cognome: utente.cognome});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: 'Errore durante il recupero del profilo utente!'});
    }
});

//Crea una nuova asta
app.post('/api/auctions',verificaAuthUtente, async (req, res) => {
    try{
        const db = await connect2db();
        const {titolo, descrizione, offertaIniziale, dataScadenza} = req.body;
        const oggi = new Date();
        const scadenza = new Date(dataScadenza);

        oggi.setHours(0,0,0,0);
        scadenza.setHours(0,0,0,0);

        if(scadenza <= oggi){
            return res.status(400).send('Data di scadenza non valida!');
        }

        const nuovaAsta = {
            titolo: titolo,
            descrizione: descrizione,
            offertaIniziale: Number(offertaIniziale),
            dataScadenza: scadenza,
            proprietario: req.session.user,
            offerte: []
        };

        await db.collection('aste').insertOne(nuovaAsta);
        return res.status(200).send('Asta creata con successo!');
    }
    catch(err){
        console.log(err);
        return res.status(500).send("Errore durante la creazione dell'asta!");
    }
});

//Mostra tutte le aste eventualmente filtrando con q
app.get('/api/auctions', async (req, res) => {
    try{
        const q = req.query.q || '';
        const db = await connect2db();      
        const filtro = {};

        if(q){
        filtro.titolo = {$regex: q, $options: 'i'}; 
        }

        const aste = await db.collection('aste').find(filtro).toArray();
        return res.status(200).json(aste);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: 'Errore durante il recupero delle aste!'});
    }
});

//Mostra i dettagli di una determinata asta
app.get('/api/auctions/:id', async (req, res) => {
    try{
        const db = await connect2db();
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const asta = await db.collection('aste').findOne({ _id: objectId });
        
        return res.status(200).json({
            _id: asta._id.toString(),
            proprietario: asta.proprietario,
            titolo: asta.titolo,
            descrizione: asta.descrizione,
            offertaIniziale: asta.offertaIniziale,
            offertaCorrente: asta.offertaCorrente,
            dataScadenza: asta.dataScadenza,
            vincitore: asta.vincitore,
        });
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: "Errore durante il recupero dei dettagli dell'asta!"});
    }
});

//Gestione di una nuova offerta per una determinata asta
app.post('/api/auctions/:id/bids', verificaAuthUtente, async (req, res) => {
    try{
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const username = req.session.user;
        const nuovaOfferta = Number(req.body.offerta);
        const db = await connect2db();
        const asta = await db.collection('aste').findOne({ _id: objectId });

        if (nuovaOfferta <= (asta.offertaCorrente || asta.offertaIniziale)) {
            return res.status(400).send('Offerta troppo bassa!');
        }

        await db.collection('aste').updateOne({_id: objectId}, {$set: {offertaCorrente: nuovaOfferta, vincitore: username}});
        await db.collection('offerte').insertOne({astaId: objectId, utente: username, valore: nuovaOfferta, dataOfferta: new Date()});

        return res.status(200).send('Offerta inserita con successo!');
    }
    catch(err){
        console.log(err);
        return res.status(500).send("Errore durante l'inserimento dell'offerta!");
    }
});

//Mostra lo storico delle offerte per una determinata asta
app.get('/api/auctions/:id/bids', async (req, res) => {
    try{
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const db = await connect2db();

        const offerte = await db.collection('offerte').find({ astaId: objectId }).toArray();
        return res.status(200).json(offerte);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: 'Errore durante il recupero dello storico delle offerte!'});
    }
});

//Mostra i dettagli di una determinata offerta
app.get('/api/bids/:id',async (req,res)=>{
    try{
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const db = await connect2db();

        const offerta = await db.collection('offerte').findOne({ _id: objectId });
        return res.status(200).json(offerta);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: "Errore durante il recupero dei dettagli dell'offerta"});
    }
});

//Modifica un'asta
app.put('/api/auctions/:id', verificaAuthUtente, async (req, res) => {
    try{
        const db = await connect2db();
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const asta = await db.collection('aste').findOne({_id: objectId});

        if(asta.proprietario === req.session.user){
            const {titolo, descrizione} = req.body;

            await db.collection('aste').updateOne({_id: objectId}, {$set: {titolo, descrizione}});
            res.status(200).send('Asta modificata con successo!');
        }
    }catch(err){
        console.log(err); 
        return res.status(500).send("Errore durante la modifica dell'asta!");
    }
});

//Elimina un'asta
app.delete('/api/auctions/:id', verificaAuthUtente, async (req, res) => {
    try{
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const db = await connect2db();
        const asta = await db.collection('aste').findOne({ _id: objectId });

        if(asta.proprietario === req.session.user){
            await db.collection('aste').deleteOne({_id: objectId});
            return res.status(200).send('Asta eliminata con successo!'); 
        }
    }
    catch(err){
        console.log(err);
        return res.status(500).send("Errore durante l'eliminazione dell'asta");
    }
});

//Mostra utenti eventualmente filtrando con q
app.get('/api/users', async (req, res) => {
    try{
        const q = req.query.q || '';
        const db = await connect2db();
        const filtro = {};
        
        if(q){
            filtro.username = {$regex: q, $options: 'i'};
        }
        const utenti = await db.collection('utenti').find(filtro).toArray();
        return res.status(200).json(utenti);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: 'Errore durante il recupero degli utenti!'});
    }
});

//Mostra i dettagli di un determinato utente
app.get('/api/users/:id', async (req, res) => {
    try{
        const db = await connect2db();
        const id = req.params.id;
        const objectId = new ObjectId(id);
        const utente = await db.collection('utenti').findOne({_id: objectId});
        const asteVinte = await db.collection('aste').find({vincitore: utente.username}).toArray();
        
        let asteVinteChiuse = [];
        const oggi = new Date();
        oggi.setHours(0,0,0,0);

        asteVinte.forEach(asta => {
            const scadenza = new Date(asta.dataScadenza);
            scadenza.setHours(0,0,0,0);
            if(oggi > scadenza){
                asteVinteChiuse.push(asta);
            }
        });

        let offerteVinte;
        if(asteVinte.length > 0){
            offerteVinte = asteVinteChiuse;
        }
        else{
            offerteVinte = [];
        }

        return res.status(200).json({
            username: utente.username,
            nome: utente.nome,
            cognome: utente.cognome,
            offerteVinte: offerteVinte
        });
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: "Errore durante il recupero dei dettagli dell'utente!"});  
    }
});

//Mostra solo le aste dell'utente loggato
app.get('/api/mie_aste', verificaAuthUtente, async (req, res) => {
    try{
        const db = await connect2db();
        const proprietario = req.session.user;

        const aste = await db.collection('aste').find({ proprietario }).toArray();

        return res.status(200).json(aste);
    }
    catch(err){
        console.log(err);
        return res.status(500).json({messaggio: 'Errore durante il recupero delle aste!'});
    }
});

//Gestione della funzione di logout
app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.redirect('/pagine/login.html');
    });
});




app.listen(3000, () => {
    console.log('Server avviato');
});