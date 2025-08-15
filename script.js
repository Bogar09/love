// Lista de "te amo" en varios idiomas
const palabras = [ 
    "Te amo", "Je t'aime", "チーム", "我爱你", "Ich liebe dich",
    "Ti amo", "Σ' αγαπώ", "أحبك", "I love you", "Я тебя люблю",
    "Te quiero", "Eu te amo", "Mahal kita", "Seni seviyorum", "Te iubesc"
];

// Iniciar música al primer clic
document.addEventListener('click', function() {
    const audio = document.getElementById('loveSong');
    audio.play().catch(e => console.log("Audio:", e));
}, { once: true });

/**
 * Crear elemento (palabra o foto)
 */
function crearElemento(tipo) {
    const elemento = document.createElement('div');
    elemento.className = tipo;
    
    if (tipo === 'word') {
        elemento.textContent = palabras[Math.floor(Math.random() * palabras.length)];
        elemento.style.left = `${10 + Math.random() * 80}%`;
        elemento.style.fontSize = `${22 + Math.random() * 14}px`; // más grande
    } else {
        elemento.style.backgroundImage = `url(photos/photo${Math.floor(Math.random() * 10) + 1}.jpg)`;
        elemento.style.width = `${60 + Math.random() * 40}px`; // más grande
        elemento.style.height = elemento.style.width;
        elemento.style.left = `${10 + Math.random() * 80}%`;
    }
    
    elemento.style.top = '-50px';
    elemento.style.animationDuration = `${tipo === 'word' ? 5 + Math.random() * 10 : 8 + Math.random() * 15}s`;
    
    document.getElementById('heartContainer').appendChild(elemento);
    
    elemento.addEventListener('animationiteration', () => {
        elemento.style.top = '-50px';
        elemento.style.left = `${10 + Math.random() * 80}%`;
        if (tipo === 'word') {
            elemento.textContent = palabras[Math.floor(Math.random() * palabras.length)];
        } else {
            elemento.style.backgroundImage = `url(photos/photo${Math.floor(Math.random() * 10) + 1}.jpg)`;
        }
    });
}

/**
 * Crear lluvia inicial
 */
function iniciarLluvia() {
    for (let i = 0; i < 50; i++) setTimeout(() => crearElemento('word'), i * 300);
    for (let i = 0; i < 25; i++) setTimeout(() => crearElemento('photo'), i * 400);
}

document.addEventListener('DOMContentLoaded', iniciarLluvia);
