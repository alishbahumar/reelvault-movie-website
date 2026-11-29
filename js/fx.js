/* fx.js - animations: starfield, scroll reveal, 3D card tilt, row arrows */
const cv = $('#stars'), cx = cv.getContext('2d'); let S = [];
function rs() { cv.width = innerWidth; cv.height = innerHeight; S = Array.from({ length: 70 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.4 + .3, v: Math.random() * .3 + .08 })) }
rs(); onresize = rs;
(function a() { cx.clearRect(0, 0, cv.width, cv.height); S.forEach(s => { s.y = (s.y + s.v) % cv.height; cx.fillStyle = s.r > 1 ? '#e50914' : '#fff'; cx.globalAlpha = .6; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill() }); requestAnimationFrame(a) })();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .08 });

/* call this after adding new cards/rows to the page so they get animated too */
function fxInit(root) {
    root = root || document;
    root.querySelectorAll('.reveal,.st').forEach(e => { if (!e._o) { e._o = 1; io.observe(e) } });
    root.querySelectorAll('.tilt').forEach(c => {
        if (c._t) return; c._t = 1;
        c.onmousemove = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.05)` };
        c.onmouseleave = () => c.style.transform = '';
    });
    root.querySelectorAll('.rowwrap').forEach(w => {
        if (w._a) return; w._a = 1;
        const r = w.querySelector('.row2');
        w.querySelectorAll('.rarr').forEach((b, i) => b.onclick = () => r.scrollBy({ left: (i ? 1 : -1) * r.clientWidth * .8, behavior: 'smooth' }));
    });
}
fxInit();
