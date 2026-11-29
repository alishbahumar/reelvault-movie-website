<?php require 'config.php';need_admin();set_time_limit(0);@ini_set('output_buffering','off');@ini_set('zlib.output_compression',0);
echo '<!doctype html><meta charset="utf-8"><body style="background:#09090d;color:#eee;font:15px/1.7 monospace;padding:24px"><h2>ReelVault setup: fetching real posters &amp; trailers</h2><p>Keep this tab open. It runs once (about 2-3 minutes). Needs internet.</p>';
foreach(rows(q('SELECT * FROM movies ORDER BY id')) as $m){$msg=[];
 if(empty($m['thumb'])){$j=json_decode((string)http_get('https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch='.urlencode($m['title'].' '.$m['year'].' film').'&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=420&pilicense=any&format=json',true),true);
  $pg=$j['query']['pages']??[];$p=$pg?reset($pg):[];$t=$p['thumbnail']['source']??'';
  if($t){q('UPDATE movies SET thumb=? WHERE id=?','si',$t,$m['id']);$msg[]='poster ✓';}else $msg[]='poster ✗ (generated art used)';}
 if(empty($m['trailer'])){$h=http_get('https://www.youtube.com/results?search_query='.urlencode($m['title'].' '.$m['year'].' official trailer').'&sp=EgIQAQ%3D%3D');
  if($h&&preg_match('/"videoId":"([\w-]{11})"/',$h,$x)){q('UPDATE movies SET trailer=? WHERE id=?','si',$x[1],$m['id']);$msg[]='trailer ✓';}else $msg[]='trailer ✗';}
 echo e($m['title']).' — '.($msg?implode(' · ',$msg):'already done').'<br>';echo str_pad('',1024);@ob_flush();flush();}
echo '<h3>Done ✓</h3><a href="../index.html" style="color:#e50914;font-size:18px">Open ReelVault →</a>';
