<?php
/* logout.php - POST {t} */
require 'config.php';
post_only(); chk();
session_destroy();
out(['ok' => 1]);
