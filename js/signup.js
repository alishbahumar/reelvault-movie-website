/* signup.js - create account form -> api/register.php */
App.ready.then(() => { if (App.user) location.href = 'profile.html' });
const sf = $('#sf');
sf.onsubmit = e => {
    e.preventDefault();
    if (!validate(sf)) return;
    if (!/^[A-Za-z0-9_ ]{3,30}$/.test(sf.username.value.trim())) { formErr(sf, 'Username: 3-30 characters (letters, numbers, space or _)'); return }
    api('register.php', { username: sf.username.value.trim(), email: sf.email.value.trim(), password: sf.password.value, confirm: sf.confirm.value }).then(d => {
        if (d.ok) { flash('Account created! Please login.'); location.href = 'login.html' }
        else formErr(sf, d.err || 'Could not create account');
    }).catch(() => formErr(sf, 'Server not reachable'));
};
