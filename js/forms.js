/* forms.js - form validation (form.vf) + the "Are you sure?" box */
function validate(f) {
    let bad = 0;
    f.querySelectorAll('input').forEach(i => {
        i.classList.remove('bad'); const v = i.value.trim();
        if ((i.required && !v) || (i.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) ||
            (i.name === 'password' && v && v.length < 6 && f.querySelector('[name=confirm],[name=current]')) ||
            (i.name === 'confirm' && v !== f.password.value)) { i.classList.add('bad'); bad = 1 }
    });
    if (bad) toast('Please fix the highlighted fields', 'err');
    return !bad;
}
/* confirmBox('Delete it?', () => ...) shows the modal and runs the function on Yes */
function confirmBox(text, yes) {
    const m = $('#modal'); $('#mtxt').textContent = text; m.classList.add('on');
    $('#myes').onclick = () => { m.classList.remove('on'); yes() };
    $('#mno').onclick = () => m.classList.remove('on');
}
/* show an error line at the top of a form */
function formErr(f, msg) {
    let p = f.querySelector('.err'); if (!p) { p = document.createElement('p'); p.className = 'err'; const h = f.querySelector('h1,h2'); h ? h.after(p) : f.prepend(p) }
    p.textContent = msg;
}
