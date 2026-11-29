/* common.js - shared helpers, session + navbar, toast, footer year (loaded on every page) */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const CATS = ['Action','Adventure','Animation','Comedy','Crime','Drama','Horror','Romance','Sci-Fi','Thriller'];
const IND = ['Hollywood','Bollywood','Lollywood','Classic'];
const App = { user: null, csrf: '', list: [] };

/* escape text before putting it inside HTML */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));

/* small pop-up message at the bottom */
function toast(m, t) { const x = $('#toast'); if (!x) return; x.textContent = m; x.className = 'on ' + (t || ''); clearTimeout(x._t); x._t = setTimeout(() => x.className = '', 3000) }
/* a message that survives a page change (saved in the browser for one page) */
function flash(m, t) { sessionStorage.setItem('rv_flash', JSON.stringify([m, t || ''])) }
try { const f = JSON.parse(sessionStorage.getItem('rv_flash')); sessionStorage.removeItem('rv_flash'); if (f) toast(f[0], f[1] === 'err' ? 'err' : '') } catch (e) {}

/* talk to the PHP backend: api('login.php', {..}) = POST, api('movies.php') = GET */
function api(file, body) {
    const o = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ t: App.csrf }, body)) } : {};
    return fetch('api/' + file, o).then(r => r.json().then(d => { d._status = r.status; return d }));
}

/* ask the server who is logged in, then draw the navbar */
App.ready = fetch('api/session.php').then(r => r.json()).then(d => { App.user = d.user; App.csrf = d.csrf; drawNav() })
    .catch(() => { drawNav(); toast('Backend not running. Start XAMPP MySQL and the PHP server.', 'err') });

function drawNav() {
    const here = location.pathname.split('/').pop() || 'index.html', p = new URLSearchParams(location.search), ind = p.get('ind') || '';
    $$('.menu a').forEach(a => {
        const h = a.getAttribute('href'), u = new URL(h, location.href), aInd = u.searchParams.get('ind') || '';
        const same = u.pathname.split('/').pop() === here && (here !== 'movies.html' || aInd === ind);
        a.classList.toggle('active', same);
    });
    const menu = $('.menu'), who = $('.who');
    if (App.user && App.user.role === 'admin' && menu && !$('#adminlink')) menu.insertAdjacentHTML('beforeend', '<a id="adminlink" href="admin.html"' + (here === 'admin.html' ? ' class="active"' : '') + '>Admin</a>');
    if (who) who.innerHTML = App.user
        ? '<a href="profile.html">Hi, ' + esc(App.user.username) + '</a><a class="nbtn" href="#" id="logout">Logout</a>'
        : '<a class="nbtn" href="login.html">Login</a><a class="nbtn red" href="signup.html">Sign Up</a>';
    const lo = $('#logout');
    if (lo) lo.onclick = e => { e.preventDefault(); api('logout.php', {}).then(() => { flash('You have been logged out'); location.href = 'login.html' }) };
}
/* update the small counter next to "My List" */
function setCount(n) { const c = $('#cnt'); if (c) { c.textContent = n; c.classList.add('pop'); setTimeout(() => c.classList.remove('pop'), 400) } }

/* menu button (phones) + navbar change on scroll + cursor glow */
$('#burger').onclick = () => $('#links').classList.toggle('on');
addEventListener('scroll', () => $('.nav').classList.toggle('sc', scrollY > 40));
const gl = $('#glow'); let gx = 0, gy = 0, tx = 0, ty = 0;
addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY });
(function l() { gx += (tx - gx) * .12; gy += (ty - gy) * .12; gl.style.left = gx + 'px'; gl.style.top = gy + 'px'; requestAnimationFrame(l) })();

/* footer year */
const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
