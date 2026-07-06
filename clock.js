const canvas = document.getElementById('topo-canvas');
const ctx = canvas.getContext('2d');
let W, H, cellSize, time = 0;


function updateClock() {
    const now = new Date();
    const hmEl = document.getElementById('hm');
    const secEl = document.getElementById('sec');
    const dateEl = document.getElementById('date');

    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    hmEl.textContent = `${hh}:${mm}`;
    secEl.textContent = ss;

    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('en-US', options).toUpperCase();
}

function animate() {
    time += 0.3;
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * window.devicePixelRatio;
    canvas.height = H * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
});

setInterval(updateClock, 1000);
updateClock();
animate();