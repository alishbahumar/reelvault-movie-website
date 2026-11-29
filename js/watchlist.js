/* watchlist.js - the + button on every card: add / remove from My List (AJAX -> api/list.php) */
document.addEventListener('click', e => {
    const b = e.target.closest('.addb'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (!App.user) { toast('Please login to use My List', 'err'); setTimeout(() => location.href = 'login.html', 900); return }
    api('list.php', { id: b.dataset.id }).then(d => {
        if (d.err) { toast(d.err, 'err'); return }
        App.list = d.on ? App.list.concat(+b.dataset.id) : App.list.filter(x => x != b.dataset.id);
        $$('.addb[data-id="' + b.dataset.id + '"]').forEach(x => { x.classList.toggle('on', d.on); x.textContent = x.classList.contains('lg') ? (d.on ? '✓ In My List' : '+ My List') : (d.on ? '✓' : '+') });
        const pc = $('#pcount'); if (pc) pc.textContent = d.count;
        setCount(d.count);
        toast(d.on ? 'Added to My List ✓' : 'Removed from My List');
    }).catch(() => toast('Something went wrong', 'err'));
}, true);
