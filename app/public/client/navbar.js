async function caricaNavbar(){
    try{
        const url = '/api/navbar';
        const res = await fetch(url);
        const opzioniAggiuntive = await res.text();
        const opzioniAggiornate = document.getElementById('opzioni');
        
        opzioniAggiornate.innerHTML += opzioniAggiuntive;

        const logoutLink = document.getElementById('logoutLink');
        if(logoutLink){
            logoutLink.addEventListener('click', () => {
                localStorage.removeItem('utenteLoggato');
            });
        }
    }
    catch(err){
        console.log(err);
    }
};

caricaNavbar();
