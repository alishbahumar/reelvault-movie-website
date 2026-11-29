/* movies.js - Browse page: instant search + filters + sorting */
loadMovies().then(d => {
    const G = $('#bgrid'), p = new URLSearchParams(location.search);
    G.innerHTML = d.movies.map(card).join('');
    afterRender(G);

    const cs = [...G.children], st = { q: '', i: p.get('ind') || '', c: p.get('cat') || '', r: 0, y: '', s: 'r', f: 0 };
    const fq = $('#fq'), fc = $('#fc'), fr = $('#fr'), fy = $('#fy'), fs = $('#fs'), ff = $('#ff');
    function ap() {
        let n = 0;
        cs.forEach(c => {
            const y = +c.dataset.y;
            const ok = c.dataset.t.includes(st.q) && (!st.i || c.dataset.ind == st.i) && (!st.c || c.dataset.cat == st.c) && (+c.dataset.r >= st.r) && (!st.f || c.dataset.v == '1') &&
                (!st.y || (st.y == 'old' ? y < 1990 : y >= +st.y && y < +st.y + 10));
            c.style.display = ok ? '' : 'none';
            if (ok) { n++; c.classList.add('in') }
        });
        const k = { r: (a, b) => b.dataset.r - a.dataset.r, n: (a, b) => b.dataset.y - a.dataset.y, o: (a, b) => a.dataset.y - b.dataset.y, a: (a, b) => a.dataset.t.localeCompare(b.dataset.t) }[st.s];
        [...cs].sort(k).forEach(c => G.appendChild(c));
        $('#fn').textContent = n + ' movie' + (n == 1 ? '' : 's') + ' found';
        $('#fe').hidden = n > 0;
        $$('#fi button').forEach(b => b.classList.toggle('on', b.dataset.v == st.i));
    }
    fq.oninput = () => { st.q = fq.value.toLowerCase().trim(); ap() };
    fc.onchange = () => { st.c = fc.value; ap() };
    fr.onchange = () => { st.r = +fr.value; ap() };
    fy.onchange = () => { st.y = fy.value; ap() };
    fs.onchange = () => { st.s = fs.value; ap() };
    ff.onchange = () => { st.f = ff.checked ? 1 : 0; ap() };
    $('#fi').onclick = e => { if (e.target.dataset.v !== undefined) { st.i = e.target.dataset.v; ap() } };
    $('#fx').onclick = () => { Object.assign(st, { q: '', i: '', c: '', r: 0, y: '', s: 'r', f: 0 }); fq.value = ''; fc.value = ''; fr.value = '0'; fy.value = ''; fs.value = 'r'; ff.checked = false; ap() };
    fc.value = st.c; ap();
});
