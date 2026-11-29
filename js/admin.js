/* admin.js - admin panel: add / edit / delete movies, manage users (talks to api/admin.php) */
let DATA = { movies: [], users: [], me: 0 };
const mf = $('#mf');
$('#mc').innerHTML = CATS.map(c => '<option>' + c + '</option>').join('');
$('#mi').innerHTML = IND.map(c => '<option>' + c + '</option>').join('');

App.ready.then(() => {
    if (!App.user || App.user.role !== 'admin') { flash('Admins only', 'err'); location.href = 'login.html'; return }
    refresh();
});
function refresh(msg) {
    api('admin.php').then(d => {
        if (d.err) { toast(d.err, 'err'); return }
        DATA = d; draw(); if (msg) toast(msg);
    });
}
function draw() {
    $('#mh2').textContent = 'Movies (' + DATA.movies.length + ')';
    $('#uh2').textContent = 'Users (' + DATA.users.length + ')';
    $('#mtbl').innerHTML = '<tr><th>ID</th><th>Title</th><th>Genre</th><th>Min</th><th>★</th><th></th></tr>' + DATA.movies.map(g =>
        '<tr><td>' + g.id + '</td><td><a href="movie.html?id=' + g.id + '">' + esc(g.title) + '</a></td><td>' + esc(g.category) + '</td><td>' + esc(g.duration) + '</td><td>' + esc(g.rating) + '</td>' +
        '<td><button class="btn sm" data-edit="' + g.id + '">Edit</button> <button class="btn sm danger" data-del="' + g.id + '">Delete</button></td></tr>').join('');
    $('#utbl').innerHTML = '<tr><th>ID</th><th>User</th><th>Email</th><th>Role</th><th></th></tr>' + DATA.users.map(x =>
        '<tr><td>' + x.id + '</td><td>' + esc(x.username) + '</td><td>' + esc(x.email) + '</td><td>' + x.role + '</td><td>' +
        (x.id != DATA.me ? '<button class="btn sm ghost" data-role="' + x.id + '">Toggle role</button> <button class="btn sm danger" data-deluser="' + x.id + '">Delete</button>' : '(you)') + '</td></tr>').join('');
}
/* clicks inside the two tables */
document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.edit) fill(DATA.movies.find(g => g.id == d.edit));
    else if (d.del) { const g = DATA.movies.find(g => g.id == d.del); confirmBox("Delete '" + g.title + "'?", () => act({ action: 'del', id: g.id })) }
    else if (d.role) act({ action: 'role', id: d.role });
    else if (d.deluser) { const x = DATA.users.find(x => x.id == d.deluser); confirmBox('Delete user ' + x.username + '?', () => act({ action: 'deluser', id: x.id })) }
});
function act(body) { api('admin.php', body).then(r => { if (r.err) toast(r.err, 'err'); else { DATA = r; draw(); toast(r.msg) } }) }

/* movie form: fill for editing, reset for adding */
function fill(g) {
    mf.elements.id.value = g.id; mf.elements.title.value = g.title; mf.elements.category.value = g.category; mf.elements.year.value = g.year; mf.elements.duration.value = g.duration;
    mf.elements.rating.value = g.rating; mf.elements.image_url.value = g.image_url || ''; mf.elements.industry.value = g.industry; mf.elements.video.value = g.video || '';
    mf.elements.description.value = g.description || ''; mf.elements.featured.checked = !!+g.featured;
    $('#mh').textContent = 'Edit movie #' + g.id; $('#msave').textContent = 'Update'; $('#mcancel').hidden = false;
    scrollTo({ top: 0, behavior: 'smooth' });
}
function resetForm() {
    mf.reset(); mf.elements.id.value = 0; mf.elements.year.value = '2025'; mf.elements.duration.value = '120'; mf.elements.rating.value = '4.0';
    $('#mh').textContent = 'Add new movie'; $('#msave').textContent = 'Add movie'; $('#mcancel').hidden = true;
}
$('#mcancel').onclick = e => { e.preventDefault(); resetForm() };
mf.onsubmit = e => {
    e.preventDefault();
    if (!validate(mf)) return;
    api('admin.php', {
        action: 'save', id: mf.elements.id.value, title: mf.elements.title.value, category: mf.elements.category.value, year: mf.elements.year.value, duration: mf.elements.duration.value, rating: mf.elements.rating.value,
        image_url: mf.elements.image_url.value, industry: mf.elements.industry.value, video: mf.elements.video.value, description: mf.elements.description.value, featured: mf.elements.featured.checked ? 1 : 0
    }).then(r => { if (r.err) toast(r.err, 'err'); else { DATA = r; draw(); toast(r.msg); resetForm() } });
};
