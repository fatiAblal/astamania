const id = window.location.search.split('id=')[1];
const utenteLoggato = localStorage.getItem('utenteLoggato');
const storicoLink = document.getElementById('storicoLink');
const contenitoreVincitoreAttuale = document.getElementById('contenitoreVincitoreAttuale');
const vincitoreAttuale = document.getElementById('vincitoreAttuale');
const contenitoreVincitoreFinale = document.getElementById('contenitoreVincitoreFinale');
const vincitoreFinale = document.getElementById('vincitoreFinale');
const sezioneNuovaOfferta = document.getElementById('sezioneNuovaOfferta');

async function mostraDettagliAsta(){
    try{
        const url = `/api/auctions/${id}`;
        const res = await fetch(url);
        const asta = await res.json();

        if(res.ok){
            const oggi = new Date().toISOString().split('T')[0];
            const scadenza = new Date(asta.dataScadenza).toISOString().split('T')[0];

            document.getElementById('username').textContent = asta.proprietario;
            document.getElementById('titolo').textContent = asta.titolo;
            document.getElementById('descrizione').textContent = asta.descrizione;
            document.getElementById('offertaIniziale').textContent = asta.offertaIniziale;
            document.getElementById('offertaCorrente').textContent = asta.offertaCorrente || 'Nessuna offerta';
            document.getElementById('dataScadenza').textContent = scadenza;

            if(!asta.offertaCorrente){
                storicoLink.style.display = 'none';
            } 
            else{
                storicoLink.href = `/pagine/storico_offerte.html?id=${asta._id}`;
            }

            if(oggi <= scadenza){
                vincitoreAttuale.textContent = asta.vincitore || 'Nessun vincitore attuale';
                contenitoreVincitoreAttuale.style.display = 'block';
                contenitoreVincitoreFinale.style.display = 'none';
            }
            else{
                vincitoreFinale.textContent = asta.vincitore || 'Nessun vincitore finale';
                contenitoreVincitoreFinale.style.display = 'block';
                contenitoreVincitoreAttuale.style.display = 'none';
            }

            if(utenteLoggato && utenteLoggato !== asta.proprietario && oggi <= scadenza){
                sezioneNuovaOfferta.style.display = 'block';
            }
        }
        else{
            console.log(asta.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

mostraDettagliAsta();
