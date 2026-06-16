const {ObjectId} = require('mongodb');
const {connect2db} = require('./db');

async function popolamentoDB(){
    try{
        const db = await connect2db();

        //Svuoto le collezioni per sicurezza
        await db.collection('utenti').deleteMany({});
        await db.collection('aste').deleteMany({});
        await db.collection('offerte').deleteMany({});

        //Inserisco gli utenti nel database
        await db.collection('utenti').insertMany([
        {_id: new ObjectId(), username: 'mario27', nome: 'Mario', cognome: 'Rossi', password: 'password123'},
        {_id: new ObjectId(), username: 'luigi38', nome: 'Luigi', cognome: 'Bianchi', password: 'ciao!!!'},
        {_id: new ObjectId(), username: 'nadia65', nome: 'Nadia', cognome: 'Verdi', password: 'pippo2000'}
        ]);

        //Creo alcune aste
        const aste = await db.collection('aste').insertMany([
        {
            _id: new ObjectId(),
            proprietario: 'mario27',
            titolo: 'Vaso in ceramica',
            descrizione: 'Vaso decorato a mano con dettagli in bronzo.',
            offertaIniziale: 100,
            dataScadenza: new Date("2025-08-20"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'mario27',
            titolo: 'Orologio antico',
            descrizione: 'Orologio antico funzionante con dettagli in oro puro.',
            offertaIniziale: 300,
            dataScadenza: new Date("2025-09-03"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'mario27',
            titolo: 'Chitarra in legno',
            descrizione: 'Chitarra con custodia in ottime condizioni.',
            offertaIniziale: 50,
            dataScadenza: new Date("2025-09-10"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'luigi38',
            titolo: 'Macchina fotografica vintage',
            descrizione: 'Macchina fotografica in buone condizioni con custodia originale.',
            offertaIniziale: 250,
            dataScadenza: new Date("2025-09-07"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'luigi38',
            titolo: 'Bicicletta elettrica',
            descrizione: 'Bicicletta blu con cestino in buone condizioni.',
            offertaIniziale: 250,
            dataScadenza: new Date("2025-08-25"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'luigi38',
            titolo: 'Set di stoviglie',
            descrizione: 'Stoviglie in porcellana decorate con motivi floreali.',
            offertaIniziale: 70,
            dataScadenza: new Date("2025-09-20"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'nadia65',
            titolo: 'Armadio in legno',
            descrizione: 'Armadio bianco con maniglie nere in ottime condizioni.',
            offertaIniziale: 150,
            dataScadenza: new Date("2025-09-12"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'nadia65',
            titolo: 'Divano in velluto',
            descrizione: 'Divano in velluto nero con decorazioni blu.',
            offertaIniziale: 80,
            dataScadenza: new Date("2025-09-06"),
            offerte: [],
        },
        {
            _id: new ObjectId(),
            proprietario: 'nadia65',
            titolo: 'Lavatrice',
            descrizione: 'Lavatrice celeste da 9 kg in buone condizioni.',
            offertaIniziale: 100,
            dataScadenza: new Date("2025-08-23"),
            offerte: [],
        }
        ]);

        //Inserisco delle offerte
        const offerte = await db.collection('offerte').insertMany([
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['0'],
            utente: 'luigi38',
            valore: 120,
            dataOfferta: new Date("2025-08-15")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['0'],
            utente: 'nadia65',
            valore: 140,
            dataOfferta: new Date("2025-08-18")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['1'],
            utente: 'luigi38',
            valore: 310,
            dataOfferta: new Date("2025-08-10")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['4'],
            utente: 'nadia65',
            valore: 270,
            dataOfferta: new Date("2025-08-15")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['4'],
            utente: 'mario27',
            valore: 290,
            dataOfferta: new Date("2025-08-21")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['5'],
            utente: 'nadia65',
            valore: 80,
            dataOfferta: new Date("2025-08-24")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['6'],
            utente: 'mario27',
            valore: 170,
            dataOfferta: new Date("2025-08-10")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['6'],
            utente: 'luigi38',
            valore: 190,
            dataOfferta: new Date("2025-08-15")
        },
        {
            _id: new ObjectId(),
            astaId: aste.insertedIds['8'],
            utente: 'mario27',
            valore: 110,
            dataOfferta: new Date("2025-08-16")
        }
        ]);

        //Aggiorno le aste per includere le nuove offerte
        await db.collection('aste').updateOne({_id: aste.insertedIds['0']}, {$push: {offerte: {$each: [offerte.insertedIds['0'], offerte.insertedIds['1']]}}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['1']}, {$push: {offerte: offerte.insertedIds['2']}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['4']}, {$push: {offerte: {$each: [offerte.insertedIds['3'], offerte.insertedIds['4']]}}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['5']}, {$push: {offerte: offerte.insertedIds['5']}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['6']}, {$push: {offerte: {$each: [offerte.insertedIds['6'], offerte.insertedIds['7']]}}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['8']}, {$push: {offerte: offerte.insertedIds['8']}});

        //Aggiorno le aste nei campi "offertaCorrente" e "vincitore"
        await db.collection('aste').updateOne({_id: aste.insertedIds['0']}, {$set: {offertaCorrente: 140, vincitore: 'nadia65'}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['1']}, {$set: {offertaCorrente: 310, vincitore: 'luigi38'}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['4']}, {$set: {offertaCorrente: 290, vincitore: 'mario27'}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['5']}, {$set: {offertaCorrente: 80, vincitore: 'nadia65'}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['6']}, {$set: {offertaCorrente: 190, vincitore: 'luigi38'}});
        await db.collection('aste').updateOne({_id: aste.insertedIds['8']}, {$set: {offertaCorrente: 110, vincitore: 'mario27'}});

        console.log("Database popolato correttamente!");
    }
    catch(err){
        console.log(err);
    }
};

popolamentoDB();
