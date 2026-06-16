const id = window.location.search.split('id=')[1];

async function caricaDettagliOfferta(){
    try{
        const url = `/api/bids/${id}`;
        const res = await fetch(url);
        const offerta = await res.json();

        if(res.ok){
            document.getElementById('utente').textContent = offerta.utente;
            document.getElementById('data').textContent = new Date(offerta.dataOfferta).toISOString().split('T')[0];
            document.getElementById('valoreOfferta').textContent = offerta.valore;
        }
        else{
            console.log(offerta.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

caricaDettagliOfferta();
