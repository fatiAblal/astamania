const formLogin = document.getElementById('formLogin');
const contenitoreMessaggi = document.querySelector('.contenitoreMessaggi');
import {mostraMessaggio} from './messaggi.js';

formLogin.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try{
        const url = '/api/auth/signin';
        const res = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({username, password})
        });

        if(res.ok){
            localStorage.setItem('utenteLoggato', username);
            window.location.href = '/pagine/profilo.html';
        }
        else{
            const messaggio = await res.text();
            mostraMessaggio(contenitoreMessaggi, messaggio, 'errore');
        }
    }
    catch(err){
        console.log(err);
    }
});
