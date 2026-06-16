export function mostraMessaggio(contenitore, testo, tipo){
    contenitore.innerHTML = '';
    contenitore.style.display = 'block';
    const p = document.createElement('p');

    if(tipo === 'successo'){
        p.style.background = 'rgba(152, 242, 127, 0.442)';
        p.style.color = 'rgb(3, 132, 55)';
    }
    else if(tipo === 'errore'){
        p.style.background = 'rgba(255, 0, 0, 0.442)';
        p.style.color = 'rgb(146, 16, 16)';
    }

    p.textContent = testo;
    contenitore.appendChild(p);
};
