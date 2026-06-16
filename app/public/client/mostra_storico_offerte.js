const id = window.location.search.split('id=')[1];
const storicoOfferte = document.getElementById('storicoOfferte');

async function mostraStoricoOfferte(){
    try{
        const url = `/api/auctions/${id}/bids`;
        const res = await fetch(url);
        const offerte = await res.json();

        storicoOfferte.innerHTML = '';

        if(res.ok){
            if(!offerte || offerte.length === 0){
                storicoOfferte.innerHTML = '<p>Ancora nessuna offerta</p>';
            }
            else{
                offerte.forEach(offerta => {
                    const div = document.createElement("div");
                    div.innerHTML = `
                        <p>
                            Offerta: €${offerta.valore}
                            <a href="/pagine/dettagli_offerta.html?id=${offerta._id}">[Dettagli offerta]</a>
                        </p>
                    `;
                    storicoOfferte.appendChild(div);
                });
            }
        }
        else{
            console.log(offerte.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

mostraStoricoOfferte();
