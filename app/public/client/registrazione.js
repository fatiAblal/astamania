const formRegistrazione = document.getElementById('formRegistrazione');
const contenitoreMessaggi = document.querySelector('.contenitoreMessaggi');
import {mostraMessaggio} from './messaggi.js';

formRegistrazione.addEventListener('submit', async (event) => {
    event.preventDefault();
    const dati = {
        username: formRegistrazione.username.value,
        nome: formRegistrazione.nome.value,
        cognome: formRegistrazione.cognome.value,
        password: formRegistrazione.password.value
    };

    try{
        const url = '/api/auth/signup';
        const res = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(dati)
        });
        const messaggio = await res.text();
        
        if(res.ok){
            mostraMessaggio(contenitoreMessaggi, messaggio, 'successo');
            setTimeout(() => {window.location.href = '/pagine/login.html'}, 2000);
        }
        else{
            mostraMessaggio(contenitoreMessaggi, messaggio, 'errore');
        }
    }
    catch(err){
        console.log(err);
    }
});
