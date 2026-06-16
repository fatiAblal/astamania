const astaCercata = document.getElementById('astaCercata');
const button = document.getElementById('button');
const tutteAste = document.getElementById('tutteAste');
const contenitoreAste = document.getElementById('contenitoreAste');

async function mostraAste(){
    try{
        const query = astaCercata.value.trim();
        const url = `/api/auctions?q=${query}`;

        const res = await fetch(url);
        const aste = await res.json();

        contenitoreAste.innerHTML = '';
        contenitoreAste.style.display = 'block';

        if(res.ok){
            if(aste.length === 0){
                contenitoreAste.innerHTML = '<p>Nessuna asta corrispondente alla tua ricerca</p>';
            }
            else{
                const oggi = new Date().toISOString().split('T')[0];

                aste.forEach(asta => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <h3>Titolo: ${asta.titolo}</h3>
                        <p>Descrizione: ${asta.descrizione}</p>
                        <p>Offerta iniziale (€): ${asta.offertaIniziale}</p>
                        <a href="/pagine/dettagli_asta.html?id=${asta._id}">Dettagli asta</a>
                    `;
                    contenitoreAste.appendChild(div);

                    const scadenza = new Date(asta.dataScadenza).toISOString().split('T')[0];
                    
                    if(oggi > scadenza){
                        div.style.background = 'rgba(255, 0, 0, 0.35)';
                    }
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

button.addEventListener('click', () => {
    mostraAste();
});
tutteAste.addEventListener('click', (event) => {
    event.preventDefault();
    astaCercata.value = '';
    mostraAste();
});
