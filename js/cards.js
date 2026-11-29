/* cards.js - builds movie cards and rows (same look as before) and loads data from api/movies.php */

/* background of a poster: real thumbnail -> own image -> coloured gradient */
function bg(g) {
    const h = (g.id * 47) % 360, l = [];
    if (g.thumb) l.push("url('" + esc(g.thumb) + "') center/cover");
    if (g.image_url) l.push("url('" + esc(g.image_url) + "') center/cover");
    l.push('linear-gradient(160deg,hsl(' + h + ',55%,22%),hsl(' + (h + 60) + ',60%,6%))');
    return l.join(',');
}
const inList = id => App.list.includes(+id);

function card(g) {
    const on = inList(g.id);
    return '<div class="card tilt reveal" data-t="' + esc(g.title.toLowerCase()) + '" data-ind="' + esc(g.industry) + '" data-cat="' + esc(g.category) + '" data-y="' + esc(g.year) + '" data-r="' + esc(g.rating) + '" data-v="' + (g.full ? 1 : 0) + '">' +
        '<a href="movie.html?id=' + g.id + '"><div class="cover" data-pt="' + esc(g.title) + '" data-py="' + esc(g.year) + '" style="background:' + bg(g) + '">' +
        '<span class="rate">★ ' + esc(g.rating) + '</span>' + (g.full ? '<span class="fm">FULL MOVIE</span>' : '') + '<span class="pl">▶</span>' +
        '<div class="ov"><h3>' + esc(g.title) + '</h3><p>' + esc(g.year) + ' · ' + esc(g.category) + ' · ' + esc(g.industry) + '</p></div></div></a>' +
        '<button class="addb' + (on ? ' on' : '') + '" data-id="' + g.id + '" title="My List">' + (on ? '✓' : '+') + '</button></div>';
}
const rowOpen = t => '<section class="wrap lane"><h2 class="st">' + esc(t) + '</h2><div class="rowwrap"><button class="rarr l">‹</button><div class="row2">';
const rowClose = '</div><button class="rarr r">›</button></div></section>';
function lane(t, gs) { return gs.length ? rowOpen(t) + gs.map(card).join('') + rowClose : '' }
function top10(gs) { return rowOpen('TOP 10 THIS WEEK') + gs.map((g, i) => '<div class="t10i"><b>' + (i + 1) + '</b>' + card(g) + '</div>').join('') + rowClose }

/* load movies (+ my list). Pass a movie id to also get that movie's video sources */
function loadMovies(id) {
    return App.ready.then(() => fetch('api/movies.php' + (id ? '?id=' + id : ''))).then(r => r.json()).then(d => { App.list = d.list || []; setCountQuiet(App.list.length); return d });
}
function setCountQuiet(n) { const c = $('#cnt'); if (c) c.textContent = n }

/* after cards are put on the page: animations + real posters */
function afterRender(root) { fxInit(root); loadPosters() }
