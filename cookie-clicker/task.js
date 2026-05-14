const counter = document.getElementById('clicker__counter');
const cookie = document.getElementById('cookie');

cookie.onclick = () => {

    counter.textContent = Number(counter.textContent) + 1;

    if (cookie.width === 200) {
        cookie.width = 180;
        cookie.height = 180;
    } else {
        cookie.width = 200;
        cookie.height = 200;
    }
};