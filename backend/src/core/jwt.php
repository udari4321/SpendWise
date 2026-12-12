<?php
/* JSON Web Tokens (HS256). Implemented directly so no Composer package is needed. */

function b64url_encode(string $d): string { return rtrim(strtr(base64_encode($d), '+/', '-_'), '='); }
function b64url_decode(string $d): string { return (string)base64_decode(strtr($d, '-_', '+/')); }

// Secret comes from config, or is generated once and kept in config/jwt_secret.key
function jwt_secret(): string {
    static $secret = null;
    if ($secret !== null) return $secret;
    if (JWT_SECRET !== '') return $secret = JWT_SECRET;
    $file = __DIR__ . '/../../config/jwt_secret.key';
    if (!is_file($file)) {
        file_put_contents($file, bin2hex(random_bytes(32)));
        @chmod($file, 0600);
    }
    return $secret = trim((string)file_get_contents($file));
}

function jwt_encode(array $claims): string {
    $h = b64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $p = b64url_encode(json_encode($claims));
    return "$h.$p." . b64url_encode(hash_hmac('sha256', "$h.$p", jwt_secret(), true));
}

// Returns the claims, or null if the token is malformed, tampered with, expired or from another issuer
function jwt_decode(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    [$h, $p, $sig] = $parts;
    $header = json_decode(b64url_decode($h), true);
    if (($header['alg'] ?? '') !== 'HS256') return null;                 // rejects "alg: none" tricks
    $expected = b64url_encode(hash_hmac('sha256', "$h.$p", jwt_secret(), true));
    if (!hash_equals($expected, $sig)) return null;                       // constant-time comparison
    $claims = json_decode(b64url_decode($p), true);
    if (!is_array($claims)) return null;
    if (($claims['exp'] ?? 0) < time() || ($claims['iss'] ?? '') !== JWT_ISSUER) return null;
    return $claims;
}
