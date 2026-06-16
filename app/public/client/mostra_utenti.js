const contenitoreUtenti = document.getElementById('contenitoreUtenti');
const button = document.getElementById('button');
const tuttiUtenti = document.getElementById('tuttiUtenti');
const utenteCercato = document.getElementById('utenteCercato');

async function mostraUtenti(){
    try{
        const query = utenteCercato.value.trim();
        const url = `/api/users?q=${query}`;

        const res = await fetch(url);
        const utenti = await res.json();

        contenitoreUtenti.innerHTML = '';
        contenitoreUtenti.style.display = 'block';

        if(res.ok){
            if(utenti.length === 0){
                contenitoreUtenti.innerHTML = '<p>Nessun utente corrispondente alla tua ricerca</p>';
            }
            else{
                utenti.forEach(utente => {
                    const div = document.createElement('div');
                    div.innerHTML = `
                        <p><strong>Username: </strong>${utente.username}</p>
                        <a href="/pagine/dettagli_utente.html?id=${utente._id}">Dettagli utente</a>
                    `;
                    contenitoreUtenti.appendChild(div);
                });
            }
        }
        else{
            console.log(utenti.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

button.addEventListener('click', () => {
    mostraUtenti();
});
tuttiUtenti.addEventListener('click', (event) => {
    event.preventDefault();
    utenteCercato.value = '';
    mostraUtenti();
});
