<?php
/* register.php - POST {username, email, password, confirm, t} */
require 'config.php';
post_only(); chk(); $d = input();
$n = trim((string)($d['username'] ?? '')); $m = trim((string)($d['email'] ?? '')); $p = (string)($d['password'] ?? '');
if (!preg_match('/^[A-Za-z0-9_ ]{3,30}$/', $n)) out(['err' => 'Username: 3-30 characters (letters, numbers, space or _)'], 422);
if (!filter_var($m, FILTER_VALIDATE_EMAIL))     out(['err' => 'Invalid email'], 422);
if (strlen($p) < 6 || $p !== ($d['confirm'] ?? '')) out(['err' => 'Password must be 6+ chars and match'], 422);
if (one(q('SELECT 1 x FROM users WHERE username=? OR email=?', 'ss', $n, $m))) out(['err' => 'Username or email already taken'], 409);
q('INSERT INTO users(username,email,password) VALUES(?,?,?)', 'sss', $n, $m, password_hash($p, PASSWORD_DEFAULT));
out(['ok' => 1]);
