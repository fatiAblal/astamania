const id = window.location.search.split('id=')[1];

async function mostraDettagliUtente(){
    try{
        const url = `/api/users/${id}`;
        const res = await fetch(url);
        const utente = await res.json();

        if(res.ok){
            document.getElementById('username').textContent = utente.username;
            document.getElementById('nome').textContent = utente.nome;
            document.getElementById('cognome').textContent = utente.cognome;
            
            const offerteVinte = document.getElementById('offerteVinte');

            if(utente.offerteVinte.length > 0){
                offerteVinte.innerHTML = '';
                utente.offerteVinte.forEach(asta => {
                    const div = document.createElement('div');
                    div.innerHTML = `<a href="/pagine/dettagli_asta.html?id=${asta._id}">Titolo: ${asta.titolo} [Offerta: ${asta.offertaCorrente}]</a>`;
                    offerteVinte.appendChild(div);
                });
            }
            else{
                offerteVinte.textContent = 'Nessuna Vincita';
            }
        }
        else{
            console.log(utente.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

mostraDettagliUtente();
