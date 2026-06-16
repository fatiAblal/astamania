async function mostraProfiloUtente(){
    try{
        const url = '/api/whoami';
        const res = await fetch(url);
        const utente = await res.json();
        if(res.ok){   
            document.getElementById('username').textContent = utente.username;
            document.getElementById('nome').textContent = utente.nome;
            document.getElementById('cognome').textContent = utente.cognome;
        }
        else{
            console.log(utente.messaggio);
        }
    }
    catch(err){
        console.log(err);
    }
};

mostraProfiloUtente();
