/* hero.js - the big hero banner (home slider + single movie hero) */
function heroSlide(g, i, single) {
    const bd = g.backdrop ? '<div class="own" style="background-image:url(\'assets/backdrops/' + g.id + '.jpg\')"></div>' : '';
    return '<div class="slide ' + (i ? '' : 'on') + '"' + (single ? '' : ' data-mid="' + g.id + '"') + '><div class="vbg"></div>' + bd +
        '<div class="pst" data-pt="' + esc(g.title) + '" data-py="' + esc(g.year) + '" style="background:' + bg(g) + '"></div><div class="bin"><h1>' + esc(g.title) + '</h1>' +
        '<div class="hmeta"><span class="star">★ ' + esc(g.rating) + '</span> • ' + esc(g.year) + ' • ' + esc(g.duration) + ' min • ' + esc(g.category) + ' • ' + esc(g.industry) + '</div>' +
        '<p>' + esc(g.description).replace(/\n/g, '<br>') + '</p><div class="hacts">' + (single ? '' : heroButtons(g)) + '</div></div></div>';
}
function heroButtons(g) {
    return (g.full ? '<a class="btn" href="movie.html?id=' + g.id + '&play=1">▶ Watch</a>' : '') +
        '<a class="btn ' + (g.full ? 'ghost' : '') + '" href="movie.html?id=' + g.id + '&play=trailer">▶ Watch Trailer</a>' +
        '<a class="btn ghost" href="movie.html?id=' + g.id + '">ⓘ More Info</a>' +
        '<button class="btn ghost addb lg" data-id="' + g.id + '">' + (inList(g.id) ? '✓ In My List' : '+ My List') + '</button>';
}
/* slider logic: arrows, dots, auto change every 14 seconds */
function initHero() {
    const sl = $$('.bill:not(.single) .slide'); if (!sl.length) return;
    let cur = 0, tm; const dots = $('.dots');
    sl.forEach((s, i) => { const d = document.createElement('i'); d.onclick = () => show(i); dots.appendChild(d) });
    function show(n) {
        sl[cur].classList.remove('on', 'vp'); sl[cur].querySelector('.vbg').innerHTML = '';
        cur = (n + sl.length) % sl.length; sl[cur].classList.add('on');
        $$('.dots i').forEach((d, i) => d.classList.toggle('on', i == cur));
        clearInterval(tm); tm = setInterval(() => show(cur + 1), 14000);
    }
    $('.arr.l').onclick = () => show(cur - 1); $('.arr.r').onclick = () => show(cur + 1); show(0);
}
