const formCreaAsta = document.getElementById('formCreaAsta');
const contenitoreMessaggi = document.querySelector('.contenitoreMessaggi');
import {mostraMessaggio} from './messaggi.js';

formCreaAsta.addEventListener('submit', async (event) => {
    event.preventDefault();
    const dati = {
        titolo: formCreaAsta.titolo.value,
        descrizione: formCreaAsta.descrizione.value,
        offertaIniziale: formCreaAsta.offertaIniziale.value,
        dataScadenza: formCreaAsta.dataScadenza.value
    };

    try{
        const url = '/api/auctions';
        const res = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(dati)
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
