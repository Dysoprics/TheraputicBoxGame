const boxref = document.querySelector('.box');
const debugref = document.querySelector('.debug-center');

let mousedown = false;
let startPos = { x: 0, y: 0 };
let menuOpen = false;

document.addEventListener('mousedown', (e1) => {
    mousedown = true;

    startPos.x = e1.clientX;
    startPos.y = e1.clientY;
    boxref.style.left = `${startPos.x}px`;
    boxref.style.top = `${startPos.y}px`;
    boxref.style.right = `${window.innerWidth - startPos.x}px`;
    boxref.style.bottom = `${window.innerHeight - startPos.y}px`;

    boxref.style.display = `block`;
});

document.addEventListener('mouseup', () => {
    mousedown = false;
    boxref.style.display = `none`;
});

document.addEventListener('mousemove', (e1) => {
    if (mousedown) {
        if (startPos.x <= e1.clientX) {
            boxref.style.right = `${Math.max(0, window.innerWidth - e1.clientX)}px`;
            boxref.style.left = `${Math.max(0, startPos.x)}px`;
        } else {
            boxref.style.right = `${Math.max(0, window.innerWidth - startPos.x)}px`;
            boxref.style.left = `${Math.max(0, e1.clientX)}px`;
        }

        if (startPos.y <= e1.clientY) {
            boxref.style.bottom = `${Math.max(0, window.innerHeight - e1.clientY)}px`;
            boxref.style.top = `${Math.max(0, startPos.y)}px`;
        } else {
            boxref.style.bottom = `${Math.max(0, window.innerHeight - startPos.y)}px`;
            boxref.style.top = `${Math.max(0, e1.clientY)}px`;
        }
    }
});

document.addEventListener('keydown', (e1) => {
    if (e1.key.toLowerCase() === 'u') {
        if (menuOpen) {
            document.querySelector('.options-message').style.display = 'inline-block';
            document.querySelector('.options-menu').style.display = 'none';
            menuOpen = false;
        } else {
            document.querySelector('.options-message').style.display = 'none';
            document.querySelector('.options-menu').style.display = 'inline-block';
            menuOpen = true;
        }
    }
});

document.querySelector('.options-menu-select').addEventListener('change', () => {
    document.body.style.backgroundImage = `url('img/${document.querySelector('.options-menu-select').value}.jpg`;
});