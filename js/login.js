/* login.js - login form -> api/login.php */
App.ready.then(() => { if (App.user) location.href = 'profile.html' });
const lf = $('#lf');
lf.onsubmit = e => {
    e.preventDefault();
    if (!validate(lf)) return;
    api('login.php', { username: lf.username.value.trim(), password: lf.password.value }).then(d => {
        if (d.ok) { flash('Welcome back, ' + d.username + '!'); location.href = d.role === 'admin' ? 'admin.html' : 'profile.html' }
        else formErr(lf, d.err || 'Login failed');
    }).catch(() => formErr(lf, 'Server not reachable'));
};
