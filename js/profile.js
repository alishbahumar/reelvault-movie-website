/* profile.js - profile page: avatar, stats, my list and account settings (password is never shown) */
loadMovies().then(d => {
    if (!App.user) { flash('Please login first', 'err'); location.href = 'login.html'; return }
    const u = App.user, fav = d.movies.filter(g => inList(g.id));
    const avg = fav.length ? (fav.reduce((s, g) => s + parseFloat(g.rating), 0) / fav.length).toFixed(1) : '-';
    const top = key => { if (!fav.length) return '-'; const c = {}; fav.forEach(g => c[g[key]] = (c[g[key]] || 0) + 1); let b = null; for (const k in c) if (b === null || c[k] > c[b]) b = k; return b };
    const since = new Date(u.created_at.replace(' ', 'T')).toLocaleString('en-US', { month: 'long', year: 'numeric' });

    $('#pbox').innerHTML =
        '<div class="pbanner glass"><div class="avatar"><span>' + esc(u.username.charAt(0).toUpperCase()) + '</span></div>' +
        '<div class="pinfo"><h1>' + esc(u.username) + '</h1><p><span class="tag">' + (u.role === 'admin' ? 'Admin' : 'Member') + '</span> Member since ' + esc(since) + '</p></div>' +
        '<a class="btn" href="movies.html">▶ Browse Movies</a></div>' +
        '<div class="stats"><div class="stat glass"><b id="pcount">' + fav.length + '</b><span>Saved Movies</span></div>' +
        '<div class="stat glass"><b>' + esc(avg) + '</b><span>Average Rating</span></div>' +
        '<div class="stat glass"><b>' + esc(top('category')) + '</b><span>Favourite Genre</span></div>' +
        '<div class="stat glass"><b>' + esc(top('industry')) + '</b><span>Favourite Industry</span></div></div>' +
        '<h2 class="st">MY LIST</h2>' +
        (fav.length ? '<div class="grid">' + fav.map(card).join('') + '</div>'
            : '<div class="glass pad empty-list"><p>Your list is empty. Press + on any movie to save it.</p><a class="btn" href="movies.html">Find Movies</a></div>') +
        '<details class="settings glass"><summary>⚙ Account Settings</summary>' +
        '<form class="vf" id="pf" novalidate autocomplete="off">' +
        '<label>Username<input name="username" autocomplete="off" value="' + esc(u.username) + '" required></label>' +
        '<label>Email<input name="email" type="email" autocomplete="off" value="' + esc(u.email) + '" required></label>' +
        '<label>Current password (only needed to change password)<input name="current" type="password" autocomplete="off" placeholder="Type current password"></label>' +
        '<label>New password<input name="password" type="password" autocomplete="new-password" placeholder="Leave empty to keep current"></label>' +
        '<button class="btn">Save changes</button></form></details>';
    afterRender();

    const f = $('#pf');
    f.onsubmit = e => {
        e.preventDefault();
        if (!validate(f)) return;
        if (f.password.value && !f.current.value) { f.current.classList.add('bad'); toast('Enter your current password to set a new one', 'err'); return }
        api('profile.php', { username: f.username.value.trim(), email: f.email.value.trim(), current: f.current.value, password: f.password.value }).then(r => {
            if (r.ok) { flash('Profile updated'); location.reload() }
            else toast(r.err || 'Could not update profile', 'err');
        }).catch(() => toast('Server not reachable', 'err'));
    };
});
