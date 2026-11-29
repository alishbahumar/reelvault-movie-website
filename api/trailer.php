<?php
/* trailer.php - finds (and saves) the YouTube trailer id of a movie. GET ?id=N */
require 'config.php';
$id = (int)($_GET['id'] ?? 0);
$m = one(q('SELECT id,title,year,trailer FROM movies WHERE id=?', 'i', $id));
if (!$m) out(['yt' => '']);
if (!$m['trailer']) {
    $h = http_get('https://www.youtube.com/results?search_query=' . urlencode($m['title'] . ' ' . $m['year'] . ' official trailer') . '&sp=EgIQAQ%3D%3D');
    if ($h && preg_match('/"videoId":"([\w-]{11})"/', $h, $x)) { $m['trailer'] = $x[1]; q('UPDATE movies SET trailer=? WHERE id=?', 'si', $x[1], $id); }
}
out(['yt' => $m['trailer'] ?? '']);
