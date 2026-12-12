<?php
// Loads configuration and every source file, applies security headers, installs the error handler.
require __DIR__ . '/../config/config.php';
ini_set('display_errors', '0');   // never print PHP errors into API responses

foreach (['core', 'services', 'controllers'] as $folder) {
    foreach (glob(__DIR__ . "/$folder/*.php") as $file) require_once $file;
}

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
header('Cache-Control: no-store');
if (!empty($_SERVER['HTTPS'])) header('Strict-Transport-Security: max-age=31536000');

if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 100000) fail('Request is too large.', 413);

ensure_security_tables();   // creates the 2 small security tables the first time (no manual import needed)

set_exception_handler(function (Throwable $e) {
    error_log($e);   // details go to the server log, never to the browser
    json_out(['error' => 'Something went wrong on the server. Please try again.', 'errors' => []], 500);
});
