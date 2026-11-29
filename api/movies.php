<?php
/* movies.php - returns all movies (+ the logged in user's list). ?id=N also returns that movie's playable sources */
require 'config.php';
$all = array_map('movie_out', rows(q('SELECT * FROM movies ORDER BY rating DESC, id')));
$list = [];
if ($u = user()) foreach (rows(q('SELECT movie_id FROM watchlist WHERE user_id=?', 'i', $u['id'])) as $x) $list[] = (int)$x['movie_id'];
$res = ['movies' => $all, 'list' => $list];
if (isset($_GET['id'])) {
    $g = one(q('SELECT * FROM movies WHERE id=?', 'i', (int)$_GET['id']));
    if (!$g) out(['err' => 'Movie not found'], 404);
    $res['movie'] = movie_out($g);
    $res['src'] = sources($g['video']);
}
out($res);
