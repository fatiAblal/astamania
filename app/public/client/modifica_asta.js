const id = window.location.search.split('id=')[1];
const titolo = document.getElementById('titolo');
const descrizione = document.getElementById('descrizione');
const offertaCorrente = document.getElementById('offertaCorrente');
const dataScadenza = document.getElementById('dataScadenza');
const button = document.getElementById('button');
const contenitoreMessaggi = document.querySelector('.contenitoreMessaggi');
const url = `/api/auctions/${id}`;
import {mostraMessaggio} from './messaggi.js';

async function caricaPartiFisseAsta(){
    try{
        const res = await fetch(url);
        const asta = await res.json();
        offertaCorrente.textContent = asta.offertaCorrente || 'Nessuna offerta';
        dataScadenza.textContent = new Date(asta.dataScadenza).toISOString().split('T')[0];
    }
    catch(err){
        console.log(err);
    }
};

caricaPartiFisseAsta();

button.addEventListener('click', async () => {
    const nuovoTitolo = titolo.value.trim();
    const nuovaDescrizione = descrizione.value.trim();

    try{
        const res = await fetch(url, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({titolo: nuovoTitolo, descrizione: nuovaDescrizione})
        });
        const messaggio = await res.text();

        if(res.ok){
            mostraMessaggio(contenitoreMessaggi, messaggio, 'successo');
            setTimeout(() => {window.location.href = '/pagine/mie_aste.html';}, 2000);
        }
        else{
            mostraMessaggio(contenitoreMessaggi, messaggio, 'errore');
        }
    }
    catch(err){
        console.log(err);
    }
});
