/* posters.js - loads real movie posters from Wikipedia (saved in localStorage so next time it is instant) */
const WK = 'https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any&format=json&origin=*&gsrsearch=';
const pz = (t, y) => {
    const k = 'pz:' + t + y, c = localStorage.getItem(k);
    if (c) return Promise.resolve(c);
    return fetch(WK + encodeURIComponent(t + ' ' + y + ' film')).then(r => r.json()).then(j => {
        const p = Object.values((j.query || {}).pages || {})[0], u = p && p.thumbnail ? p.thumbnail.source : '';
        if (u) localStorage.setItem(k, u);
        return u;
    }).catch(() => '');
};
function loadPosters() {
    const els = $$('[data-pt]:not([data-pd])'); els.forEach(e => e.dataset.pd = 1);
    let qi = 0;
    function work() {
        const el = els[qi++]; if (!el) return;
        pz(el.dataset.pt, el.dataset.py).then(u => {
            if (u) {
                const im = new Image();
                im.onload = () => {
                    el.style.backgroundImage = 'url("' + u + '"),' + getComputedStyle(el).backgroundImage;
                    el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; el.classList.add('ph');
                    const v = el.parentNode.querySelector && el.parentNode.querySelector('.vbg');
                    if (v) v.style.backgroundImage = 'url("' + u + '")';
                };
                im.src = u;
            }
        }).then(work);
    }
    for (let i = 0; i < 6; i++) work();
}
