const burger = document.querySelector('.burger');
const links = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
});