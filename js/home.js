/* home.js - home page: hero slider, Top 10 and the rows (My List, Full movies, industries, genres) */
loadMovies().then(d => {
    const all = d.movies;                                   // already sorted by rating (high to low)
    const feat = [...all].sort((a, b) => a.id - b.id).filter(g => g.featured).slice(0, 5);
    $('#bill').innerHTML = feat.map((g, i) => heroSlide(g, i)).join('') + '<button class="arr l">‹</button><button class="arr r">›</button><div class="dots"></div>';

    const mine = all.filter(g => inList(g.id)).sort((a, b) => b.id - a.id);
    let html = lane('My List', mine) + top10(all.slice(0, 10)) + lane('Now Streaming — Full Movies', all.filter(g => g.full));
    const names = { Hollywood: 'Hollywood Blockbusters', Bollywood: 'Bollywood Hits', Lollywood: 'Lollywood — Pakistani Cinema' };
    Object.keys(names).forEach(k => html += lane(names[k], all.filter(g => g.industry === k)));
    CATS.forEach(c => html += lane(c + ' Movies', all.filter(g => g.category === c)));
    $('#lanes').innerHTML = html;

    afterRender(); initHero();
});
