const btnMenu = document.getElementById('btn-menu');
const navLista = document.getElementById('nav-lista');

btnMenu.addEventListener('click', () => {
    navLista.classList.toggle('mostrar');
});