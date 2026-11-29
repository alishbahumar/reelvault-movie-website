<?php
/* list.php - add / remove a movie from My List. POST {id, t} */
require 'config.php';
post_only(); $u = need_login(); chk();
$id = (int)(input()['id'] ?? 0);
if (!one(q('SELECT 1 x FROM movies WHERE id=?', 'i', $id))) out(['err' => 'Movie not found'], 404);
if (one(q('SELECT 1 x FROM watchlist WHERE user_id=? AND movie_id=?', 'ii', $u['id'], $id))) {
    q('DELETE FROM watchlist WHERE user_id=? AND movie_id=?', 'ii', $u['id'], $id); $on = false;
} else {
    q('INSERT INTO watchlist VALUES(?,?)', 'ii', $u['id'], $id); $on = true;
}
out(['on' => $on, 'count' => (int)one(q('SELECT COUNT(*) c FROM watchlist WHERE user_id=?', 'i', $u['id']))['c']]);
