<?php
/* config.php - database connection, session and helper functions (backend only) */
session_start();
mysqli_report(MYSQLI_REPORT_OFF);
$db = @new mysqli('localhost', 'root', '', 'reelvault');
if ($db->connect_error) out(['err' => 'Database connection failed. Start MySQL in XAMPP and import database.sql'], 500);
$db->set_charset('utf8mb4');

const CATS = ['Action','Adventure','Animation','Comedy','Crime','Drama','Horror','Romance','Sci-Fi','Thriller'];
const IND  = ['Hollywood','Bollywood','Lollywood','Classic'];

/* send a JSON response and stop */
function out($data, $code = 200) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data);
    exit;
}
/* read request data (JSON body or normal form post) */
function input() {
    static $d = null;
    if ($d === null) {
        $d = json_decode(file_get_contents('php://input'), true);
        if (!is_array($d)) $d = $_POST;
    }
    return $d;
}
/* run a prepared statement */
function q($sql, $types = '', ...$p) {
    global $db;
    $s = $db->prepare($sql);
    if (!$s) out(['err' => 'Database error'], 500);
    if ($types) $s->bind_param($types, ...$p);
    $s->execute();
    return $s;
}
function rows($s) { return $s->get_result()->fetch_all(MYSQLI_ASSOC); }
function one($s)  { return $s->get_result()->fetch_assoc(); }

function user() {
    static $u = null;
    if (!$u && isset($_SESSION['uid'])) $u = one(q('SELECT * FROM users WHERE id=?', 'i', $_SESSION['uid']));
    return $u;
}
/* user data that is safe to send to the browser (never the password) */
function safe_user($u) {
    return ['id' => (int)$u['id'], 'username' => $u['username'], 'email' => $u['email'], 'role' => $u['role'], 'created_at' => $u['created_at']];
}
function need_login() { $u = user(); if (!$u) out(['err' => 'Please login first'], 401); return $u; }
function need_admin() { $u = user(); if (!$u || $u['role'] !== 'admin') out(['err' => 'Admins only'], 403); return $u; }

function csrf() { return $_SESSION['t'] ?? ($_SESSION['t'] = bin2hex(random_bytes(16))); }
function chk()  { if (!hash_equals(csrf(), (string)(input()['t'] ?? ''))) out(['err' => 'Invalid security token. Refresh the page.'], 403); }

function post_only() { if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['err' => 'POST only'], 405); }

/* movie row -> safe array for the browser */
function movie_out($g) {
    $f = __DIR__ . '/../assets/backdrops/' . (int)$g['id'] . '.jpg';
    return [
        'id' => (int)$g['id'], 'title' => $g['title'], 'category' => $g['category'], 'year' => $g['year'],
        'duration' => $g['duration'], 'rating' => $g['rating'], 'description' => $g['description'],
        'image_url' => $g['image_url'], 'thumb' => $g['thumb'], 'featured' => (int)$g['featured'],
        'industry' => $g['industry'], 'full' => $g['video'] ? 1 : 0, 'backdrop' => is_file($f) ? 1 : 0,
    ];
}
/* turn the "video" column into a list of playable sources */
function sources($video) {
    $src = [];
    foreach (array_filter(explode('|', (string)$video)) as $v) {
        if (strpos($v, 'commons:') === 0)         $src[] = ['v', 'https://commons.wikimedia.org/wiki/Special:FilePath/' . rawurlencode(substr($v, 8))];
        elseif (strpos($v, 'mp4:https://') === 0) $src[] = ['v', substr($v, 4)];
        elseif (strpos($v, 'local:') === 0)       $src[] = ['v', 'videos/' . rawurlencode(substr($v, 6))];
        elseif (strpos($v, 'yt:') === 0)          $src[] = ['i', 'https://www.youtube-nocookie.com/embed/' . preg_replace('/[^\w\-]/', '', substr($v, 3)) . '?autoplay=1'];
        elseif (preg_match('/^[\w.\-]+$/', $v))   $src[] = ['i', 'https://archive.org/embed/' . $v];
    }
    return $src;
}
function http_get($u, $wiki = false) {
    $h = ['User-Agent: ' . ($wiki ? 'ReelVaultUniProject/1.0 (student project)' : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'), 'Accept-Language: en-US,en;q=0.9', 'Cookie: CONSENT=YES+1'];
    if (function_exists('curl_init')) {
        $c = curl_init($u);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => 1, CURLOPT_FOLLOWLOCATION => 1, CURLOPT_TIMEOUT => 6, CURLOPT_SSL_VERIFYPEER => 0, CURLOPT_SSL_VERIFYHOST => 0, CURLOPT_HTTPHEADER => $h, CURLOPT_ENCODING => '']);
        $r = curl_exec($c); curl_close($c); return $r;
    }
    return @file_get_contents($u, false, stream_context_create(['http' => ['header' => implode("\r\n", $h), 'timeout' => 15], 'ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
}
