/* movie.js - single movie page: hero + "More like this" + the cinema player (full movie / trailer) */
const MID = +new URLSearchParams(location.search).get('id') || 0;
const C = $('#cinema'), F = $('#fr'), V = $('#vd'), BR = $('#srv'), SP = $('#sp');
let FULL = [], TR = null, L = [], TT = '', TYR = '', CK = 'tr2:' + MID;

loadMovies(MID).then(d => {
    const g = d.movie;
    if (!g) { flash('Movie not found', 'err'); location.href = 'movies.html'; return }
    FULL = d.src || []; TT = g.title; TYR = String(g.year);
    document.title = g.title + ' | ReelVault';
    $('#bill').innerHTML = heroSlide(g, 0, true);
    $('.hacts').innerHTML = (FULL.length ? '<button class="btn" id="pf" type="button">▶ Watch Full Movie</button>' : '') +
        '<button class="btn ' + (FULL.length ? 'ghost' : '') + '" id="pt" type="button">▶ Watch Trailer</button>' +
        '<button class="btn ghost addb lg" data-id="' + MID + '">' + (inList(MID) ? '✓ In My List' : '+ My List') + '</button>' +
        '<a class="btn ghost" href="movies.html">← Browse</a>';
    const sim = d.movies.filter(m => (m.category === g.category || m.industry === g.industry) && m.id !== MID).slice(0, 10);
    $('#more').innerHTML = lane('More Like This', sim);
    afterRender();

    tr();                                                   // start looking for the trailer in the background
    const pf = $('#pf'); if (pf) pf.onclick = () => op('f');
    $('#pt').onclick = () => op('t');
    if (/play=trailer/.test(location.search)) op('t'); else if (/play=1/.test(location.search)) op(FULL.length ? 'f' : 't');
});

/* ---- trailer lookup: saved id -> PHP/YouTube -> Apple preview -> public search ---- */
const yt = id => ({ t: 'i', u: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1' });
const itn = c => fetch('https://itunes.apple.com/search?media=movie&entity=movie&limit=8&country=' + c + '&term=' + encodeURIComponent(TT)).then(r => r.json()).then(j => {
    const a = (j.results || []).filter(x => x.previewUrl), y = x => +(x.releaseDate || '0').slice(0, 4);
    const m = a.find(x => y(x) == TYR) || a.find(x => Math.abs(y(x) - TYR) <= 1);
    return m ? { t: 'v', u: m.previewUrl } : null;
}).catch(() => null);
const pip = () => fetch('https://pipedapi.kavin.rocks/search?q=' + encodeURIComponent(TT + ' ' + TYR + ' official trailer') + '&filter=videos').then(r => r.json()).then(j => {
    const u = (j.items || [])[0]; return u ? yt(u.url.split('v=')[1]) : null;
}).catch(() => null);
const tr = () => {
    if (TR !== null) return Promise.resolve(TR);
    const c = localStorage.getItem(CK); if (c) { TR = JSON.parse(c); return Promise.resolve(TR) }
    return fetch('api/trailer.php?id=' + MID).then(r => r.json()).then(d => d.yt ? yt(d.yt) : null).catch(() => null)
        .then(r => r || itn('us')).then(r => r || itn('in')).then(r => r || pip())
        .then(r => { TR = r || {}; if (r) localStorage.setItem(CK, JSON.stringify(r)); return TR });
};

/* ---- cinema player ---- */
const items = () => {
    const a = FULL.map((s, i) => ['Full movie' + (FULL.length > 1 ? ' · S' + (i + 1) : ''), s[0], s[1], 'f']);
    if (TR && TR.u) a.push(['Trailer', TR.t, TR.u, 't']);
    return a;
};
function ld(i) {
    F.style.display = V.style.display = 'none'; V.pause(); F.src = '';
    if (!L.length) { SP.style.display = 'none'; BR.textContent = 'Trailer could not be loaded. Check your internet connection and try again.'; return }
    SP.style.display = 'block'; const s = L[i];
    if (s[1] == 'v') { V.src = s[2]; V.style.display = 'block'; V.play().catch(() => {}) } else { F.src = s[2]; F.style.display = 'block' }
    BR.innerHTML = L.map((x, j) => '<button class="sv' + (j == i ? ' on' : '') + '" data-i="' + j + '">' + x[0] + '</button>').join('');
}
function op(k) { C.classList.add('on'); SP.style.display = 'block'; tr().then(() => { L = items(); ld(Math.max(0, L.findIndex(x => x[3] == k))) }) }
V.onplaying = V.oncanplay = () => SP.style.display = 'none';
V.onwaiting = () => SP.style.display = 'block';
F.onload = () => SP.style.display = 'none';
BR.onclick = e => { if (e.target.dataset.i !== undefined) ld(+e.target.dataset.i) };
$('#cx').onclick = () => { C.classList.remove('on'); V.pause(); V.removeAttribute('src'); F.src = '' };
