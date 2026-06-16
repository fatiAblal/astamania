const idAsta = window.location.search.split('id=')[1];
const formNuovaOfferta = document.getElementById('formNuovaOfferta');
const contenitoreMessaggi = document.querySelector('.contenitoreMessaggi');
import {mostraMessaggio} from './messaggi.js';

formNuovaOfferta.addEventListener('submit', async (event) => {
    event.preventDefault();
    const nuovaOfferta = Number(document.getElementById('nuovaOfferta').value);

    try{
        const url = `/api/auctions/${idAsta}/bids`;
        const res = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({offerta: nuovaOfferta})
        });
        const messaggio = await res.text();

        if(res.ok){
            mostraMessaggio(contenitoreMessaggi, messaggio, 'successo');
            setTimeout(() => {window.location.href = `/pagine/dettagli_asta.html?id=${idAsta}`}, 2000);
        }
        else{
            mostraMessaggio(contenitoreMessaggi, messaggio, 'errore');
        }
    }
    catch(err){
        console.log(err);
    }
});
