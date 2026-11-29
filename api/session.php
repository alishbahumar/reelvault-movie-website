<?php
/* session.php - tells the browser who is logged in + gives the security token */
require 'config.php';
$u = user();
out(['login' => $u ? 1 : 0, 'user' => $u ? safe_user($u) : null, 'csrf' => csrf()]);
