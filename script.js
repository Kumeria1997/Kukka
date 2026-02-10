const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
const container = document.querySelector('.buttons-container');

let yesBtnSize = 1;

// Funzione per muovere il bottone NO
function moveNoButton() {
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calcola nuove posizioni casuali
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Aumenta la dimensione del bottone SI
    yesBtnSize += 0.1;
    yesBtn.style.transform = `scale(${yesBtnSize})`;
}

// Event listener per quando il mouse si avvicina al bottone NO (desktop)
noBtn.addEventListener('mouseover', moveNoButton);

// Event listener per dispositivi touch (mobile)
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Event listener per quando si cerca di cliccare il bottone NO
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Event listener per il bottone SI
yesBtn.addEventListener('click', () => {
    // Nascondi i bottoni
    document.querySelector('.buttons-container').style.display = 'none';
    
    // Mostra il messaggio
    message.textContent = '💖 Sapevo che avresti detto di sì! Ti amo! 💖';
    message.classList.remove('hidden');
    
    // Mostra l'immagine del cagnolino dopo un breve ritardo
    setTimeout(() => {
        document.getElementById('dogImage').classList.remove('hidden');
    }, 800);
    
    // Crea effetto coriandoli
    createConfetti();
});

// Funzione per creare l'effetto coriandoli
function createConfetti() {
    const colors = ['#ff4757', '#ff6b9d', '#c06c84', '#f67280', '#ffa502', '#ff6348'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = Math.random();
            confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            confetti.style.borderRadius = '50%';
            
            document.body.appendChild(confetti);
            
            let posY = -10;
            let posX = parseFloat(confetti.style.left);
            const fallSpeed = Math.random() * 3 + 2;
            const drift = (Math.random() - 0.5) * 2;
            
            const fall = setInterval(() => {
                posY += fallSpeed;
                posX += drift;
                confetti.style.top = posY + 'px';
                confetti.style.left = posX + 'px';
                
                if (posY > window.innerHeight) {
                    clearInterval(fall);
                    confetti.remove();
                }
            }, 20);
        }, i * 30);
    }
}
