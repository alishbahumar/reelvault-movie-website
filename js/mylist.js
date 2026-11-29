/* mylist.js - My List page */
loadMovies().then(d => {
    if (!App.user) { flash('Please login first', 'err'); location.href = 'login.html'; return }
    const my = d.movies.filter(g => inList(g.id)).sort((a, b) => b.id - a.id);
    $('#mcount').textContent = my.length + ' saved movie(s)';
    $('#mbox').innerHTML = my.length ? '<div class="grid">' + my.map(card).join('') + '</div>'
        : '<div class="glass pad" style="text-align:center"><h2>Your list is empty</h2><p>Tap the <b>+</b> on any movie to save it here.</p><a class="btn" href="movies.html">Browse Movies</a></div>';
    afterRender();
});
