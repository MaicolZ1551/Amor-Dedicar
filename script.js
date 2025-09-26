const particlesContainer = document.querySelector('.particles');

for (let i = 0; i < 40; i++) { // cantidad de corazones
    const heart = document.createElement('span');
    heart.textContent = "💖✨";
    heart.classList.add('particle');

    // posición inicial aleatoria
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.fontSize = Math.random() * 25 + 15 + "px";

    // duración aleatoria de la animación
    heart.style.animationDuration = (Math.random() * 10 + 5) + "s";

    particlesContainer.appendChild(heart);
}
