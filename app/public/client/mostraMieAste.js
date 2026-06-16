const contenitoreAste = document.getElementById('contenitoreAste');
import {mostraMessaggio} from './messaggi.js';

async function mostraMieAste(){
    try{
        const url = '/api/mie_aste';
        const res = await fetch(url);
        const aste = await res.json();
        contenitoreAste.innerHTML = '';

        if(res.ok){
            if(aste.length === 0){
                contenitoreAste.innerHTML = '<p>Non hai ancora creato aste.</p>';
            }
            else{
                aste.forEach(asta => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <h3>Titolo: ${asta.titolo}</h3>
                        <p>Descrizione: ${asta.descrizione}</p>
                        <p>Offerta iniziale (€): ${asta.offertaIniziale}</p>
                        <a href="/pagine/dettagli_asta.html?id=${asta._id}">Dettagli asta</a>

                        <div class=sezioneButtonsModificaElimina>
                            <button class="modifica" style="display: none;">Modifica</button>
                            <button class="elimina">Elimina</button>
                        </div>
                        
                        <div class="contenitoreMessaggi" style="display: none;"></div>
                    `;
                    contenitoreAste.appendChild(div);
                    
                    const oggi = new Date().toISOString().split('T')[0];
                    const scadenza = new Date(asta.dataScadenza).toISOString().split('T')[0];
                    const contenitoreMessaggi = div.querySelector('.contenitoreMessaggi');
                    const buttonModifica = div.querySelector('.modifica');
                    const buttonElimina = div.querySelector('.elimina');
                    
                    if(oggi <= scadenza){
                        buttonModifica.style.display = 'block';
                        buttonModifica.addEventListener('click', () => {
                            window.location.href = `/pagine/modifica_asta.html?id=${asta._id}`;
                        });
                    }
                    else{
                        div.style.background = 'rgba(255, 0, 0, 0.35)';
                    }

                    buttonElimina.addEventListener('click', async () => {
                        if(confirm("Sei sicuro di voler eliminare quest'asta?")){
                            try{
                                const resElimina = await fetch(`/api/auctions/${asta._id}`, {method: 'DELETE'});
                                const messaggio =await resElimina.text();

                                if(resElimina.ok){
                                    mostraMessaggio(contenitoreMessaggi, messaggio, 'successo');
                                    setTimeout(() => {div.remove();}, 2000);
                                }
                                else{
                                    mostraMessaggio(contenitoreMessaggi, messaggio, 'errore');
                                }
                            }
                            catch(err){
                                console.log(err);
                            }
                        }
                    });
                });
            }
        }
        else{
            console.log(aste.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

mostraMieAste();
