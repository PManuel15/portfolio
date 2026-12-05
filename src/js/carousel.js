const track = document.querySelector('.carousel-track');
const originals = Array.from(document.querySelectorAll('.slide'));
const dotsBox = document.querySelector('.carousel-dots');
const carousel = document.querySelector('.carousel');
const n = originals.length;

const firstClone = originals[0].cloneNode(true);
const lastClone = originals[n - 1].cloneNode(true);
firstClone.querySelectorAll('a').forEach(a => a.tabIndex = -1);
lastClone.querySelectorAll('a').forEach(a => a.tabIndex = -1);
firstClone.setAttribute('aria-hidden', 'true');
lastClone.setAttribute('aria-hidden', 'true');
track.append(firstClone);
track.prepend(lastClone);

let position = 1;      
let moving = false;    
let timer;

originals.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Image ' + (i + 1));
    dot.addEventListener('click', () => { go(i + 1); start(); });
    dotsBox.appendChild(dot);
});
const dots = dotsBox.querySelectorAll('button');

function updateDots() {
    const real = (position - 1 + n) % n;
    dots.forEach((d, i) => d.classList.toggle('active', i === real));
}

function place(pos, animate) {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateX(-${pos * 100}%)`;
    if (!animate) track.offsetWidth;   
}

function go(pos) {
    if (moving) return;
    moving = true;
    position = pos;
    place(position, true);
    updateDots();
}

track.addEventListener('transitionend', (e) => {
    if (e.target !== track) return;
    if (position === n + 1) { position = 1; place(position, false); }
    if (position === 0)     { position = n; place(position, false); }
    moving = false;
});

function start() {
    clearInterval(timer);
    timer = setInterval(() => go(position + 1), 7000);
}
function stop() { clearInterval(timer); }

document.querySelector('.next').addEventListener('click', () => { go(position + 1); start(); });
document.querySelector('.prev').addEventListener('click', () => { go(position - 1); start(); });

carousel.addEventListener('mouseenter', stop);
carousel.addEventListener('mouseleave', start);
carousel.addEventListener('focusin', stop);
carousel.addEventListener('focusout', start);

place(position, false);
updateDots();
start();