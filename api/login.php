<?php
/* login.php - POST {username, password, t} */
require 'config.php';
post_only(); chk(); $d = input();
$r = one(q('SELECT * FROM users WHERE username=? OR email=?', 'ss', (string)($d['username'] ?? ''), (string)($d['username'] ?? '')));
if ($r && password_verify((string)($d['password'] ?? ''), $r['password'])) {
    session_regenerate_id(true);
    $_SESSION['uid'] = $r['id'];
    out(['ok' => 1, 'username' => $r['username'], 'role' => $r['role']]);
}
out(['err' => 'Invalid credentials'], 401);
