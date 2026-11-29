<?php
/* profile.php - POST {username, email, current, password, t}. Password changes need the current password. */
require 'config.php';
post_only(); $u = need_login(); chk(); $d = input();
$n = trim((string)($d['username'] ?? '')); $m = trim((string)($d['email'] ?? '')); $p = (string)($d['password'] ?? ''); $cur = (string)($d['current'] ?? '');
if (!preg_match('/^[A-Za-z0-9_ ]{3,30}$/', $n) || !filter_var($m, FILTER_VALIDATE_EMAIL)) out(['err' => 'Check username/email'], 422);
if ($p !== '' && strlen($p) < 6) out(['err' => 'New password must be 6+ chars'], 422);
if ($p !== '' && !password_verify($cur, $u['password'])) out(['err' => 'Current password is wrong'], 403);
if (one(q('SELECT 1 x FROM users WHERE (username=? OR email=?) AND id<>?', 'ssi', $n, $m, $u['id']))) out(['err' => 'Username/email already used'], 409);
q('UPDATE users SET username=?,email=? WHERE id=?', 'ssi', $n, $m, $u['id']);
if ($p !== '') q('UPDATE users SET password=? WHERE id=?', 'si', password_hash($p, PASSWORD_DEFAULT), $u['id']);
out(['ok' => 1]);
