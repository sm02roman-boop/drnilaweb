<?php
// Lists the Facebook Page's reels for the video gallery. Runs on the cPanel host only.
// The Page token stays in a file above public_html, so it is never served or sent to visitors.
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=300');

$home = dirname($_SERVER['DOCUMENT_ROOT']);
$configFile = $home . '/dr-nila-facebook.php';
$cacheFile = $home . '/dr-nila-reels-cache.json';
$cacheSeconds = 3600;

function respondFromCache($file) {
    if (is_file($file)) {
        readfile($file);
    } else {
        echo '[]';
    }
    exit;
}

if (is_file($cacheFile) && time() - filemtime($cacheFile) < $cacheSeconds) {
    respondFromCache($cacheFile);
}
if (!is_file($configFile)) {
    respondFromCache($cacheFile);
}

$config = require $configFile;
$url = 'https://graph.facebook.com/v26.0/' . rawurlencode($config['page_id']) . '/video_reels?' . http_build_query([
    'fields' => 'id,description,picture',
    'limit' => 30,
    'access_token' => $config['token'],
]);

$curl = curl_init($url);
curl_setopt_array($curl, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8]);
$body = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_HTTP_CODE);

$data = is_string($body) && $status === 200 ? json_decode($body, true) : null;
if (!is_array($data) || !isset($data['data']) || !is_array($data['data'])) {
    // A failed request keeps the last good list, and never prints Facebook's reply, which could hold the token.
    respondFromCache($cacheFile);
}

$reels = [];
foreach ($data['data'] as $reel) {
    $id = isset($reel['id']) ? (string) $reel['id'] : '';
    if (!preg_match('/^\d+$/', $id)) {
        continue;
    }
    $caption = isset($reel['description']) ? trim(strtok($reel['description'], "\n")) : '';
    preg_match('/^.{0,90}/us', $caption, $short);
    $picture = isset($reel['picture']) ? (string) $reel['picture'] : '';
    $reels[] = [
        'id' => $id,
        'title' => isset($short[0]) ? $short[0] : '',
        'thumbnail' => strpos($picture, 'https://') === 0 ? $picture : '',
    ];
}

$json = json_encode($reels, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
file_put_contents($cacheFile, $json, LOCK_EX);
echo $json;
