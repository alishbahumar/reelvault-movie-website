<?php
/* admin.php - admin only. GET = movies + users. POST {action: save|del|role|deluser, ...} */
require 'config.php';
$me = need_admin();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    chk(); $d = input(); $a = $d['action'] ?? ''; $id = (int)($d['id'] ?? 0);
    if ($a === 'save') {
        $r = (float)($d['rating'] ?? 0); $dur = (float)($d['duration'] ?? 0); $t = trim((string)($d['title'] ?? ''));
        if ($t === '' || !in_array($d['category'] ?? '', CATS) || $r < 0 || $r > 10 || $dur < 0) out(['err' => 'Invalid movie data'], 422);
        $v = [$t, $d['category'], trim((string)($d['year'] ?? '')), $dur, $r, trim((string)($d['description'] ?? '')), trim((string)($d['image_url'] ?? '')), trim((string)($d['video'] ?? '')), !empty($d['featured']) ? 1 : 0, in_array($d['industry'] ?? '', IND) ? $d['industry'] : 'Hollywood'];
        if ($id) { q('UPDATE movies SET title=?,category=?,year=?,duration=?,rating=?,description=?,image_url=?,video=?,featured=?,industry=? WHERE id=?', 'sssddsssisi', ...$v, ...[$id]); $msg = 'Movie updated'; }
        else     { q('INSERT INTO movies(title,category,year,duration,rating,description,image_url,video,featured,industry) VALUES(?,?,?,?,?,?,?,?,?,?)', 'sssddsssis', ...$v); $msg = 'Movie added'; }
    } elseif ($a === 'del') { q('DELETE FROM movies WHERE id=?', 'i', $id); $msg = 'Movie deleted'; }
    elseif ($a === 'role' && $id != $me['id'])     { q("UPDATE users SET role=IF(role='admin','user','admin') WHERE id=?", 'i', $id); $msg = 'Role changed'; }
    elseif ($a === 'deluser' && $id != $me['id'])  { q('DELETE FROM users WHERE id=?', 'i', $id); $msg = 'User deleted'; }
    else out(['err' => 'Nothing to do'], 400);
}
$users = array_map('safe_user', rows(q('SELECT * FROM users ORDER BY id')));
out(['msg' => $msg ?? '', 'me' => (int)$me['id'], 'movies' => rows(q('SELECT id,title,category,year,duration,rating,description,image_url,video,featured,industry FROM movies ORDER BY id DESC')), 'users' => $users]);
