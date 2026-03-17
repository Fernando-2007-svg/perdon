const btnNo = document.getElementById('btn-no');
const btnSi = document.getElementById('btn-si');
const imagenGato = document.getElementById('imagen-gato');
const titulo = document.getElementById('titulo');

// Función que mueve el botón "No" a una posición al azar
btnNo.addEventListener('mouseenter', function () {
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
    
    btnNo.style.position = 'absolute';
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
});

// Acción cuando le dan clic al botón "Sí"
btnSi.addEventListener('click', function () {
    titulo.innerHTML = "¡Sabía que me perdonarías! ❤️";
    imagenGato.src = "https://media.tenor.com/unS767Sps4MAAAAC/cat-dance.gif"; // Cambia a gato feliz
    btnNo.style.display = 'none'; // Desaparece el botón No
});