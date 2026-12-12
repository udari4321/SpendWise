<?php
/* Login state = a signed JWT kept in an HttpOnly cookie (JavaScript cannot read it).
   Token claims: sub (user id), exp, auth_time, jti (unique id), csrf, tv (password fingerprint). */

const AUTH_COOKIE = 'sw_token';

// Short fingerprint of the stored password hash. If the password changes, old tokens stop working.
function password_stamp(int $uid): string {
    return substr(hash('sha256', (string)q('SELECT password_hash FROM users WHERE user_id=?', [$uid])->fetchColumn()), 0, 16);
}

// Creates a new token cookie. Returns the CSRF token the frontend must send with changes.
function auth_issue(int $uid, ?array $prev = null): string {
    $now = time();
    $claims = [
        'iss' => JWT_ISSUER, 'sub' => $uid, 'iat' => $now,
        'auth_time' => $prev['auth_time'] ?? $now,                      // when the user really logged in
        'jti' => bin2hex(random_bytes(16)),
        'csrf' => $prev['csrf'] ?? bin2hex(random_bytes(16)),
        'pv' => password_stamp($uid),                                   // changes when the password changes
    ];
    $claims['exp'] = min($now + JWT_TTL, $claims['auth_time'] + JWT_MAX_SESSION);
    setcookie(AUTH_COOKIE, jwt_encode($claims), [
        'expires' => $claims['exp'], 'path' => '/', 'secure' => !empty($_SERVER['HTTPS']),
        'httponly' => true, 'samesite' => 'Lax',
    ]);
    return $claims['csrf'];
}

// Validates the cookie: signature, expiry, absolute limit, logout blacklist, token version
function auth_claims(): ?array {
    static $done = false, $claims = null;
    if ($done) return $claims;
    $done = true;
    $token = $_COOKIE[AUTH_COOKIE] ?? '';
    if ($token === '' || !($c = jwt_decode($token))) return null;
    if (time() - (int)($c['auth_time'] ?? 0) > JWT_MAX_SESSION) return null;
    try {
        if (q('SELECT 1 FROM revoked_tokens WHERE jti=?', [$c['jti'] ?? ''])->fetchColumn()) return null;
    } catch (Throwable $e) { error_log($e); }
    if (!hash_equals(password_stamp((int)($c['sub'] ?? 0)), (string)($c['pv'] ?? ''))) return null;
    return $claims = $c;
}

// Every protected endpoint calls this first. Returns the logged-in user id.
function require_auth(): int {
    $c = auth_claims();
    if (!$c) fail('Please log in to continue.', 401);
    // CSRF protection: anything that changes data must echo the token from the login response
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        $sent = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
        if (!hash_equals((string)$c['csrf'], $sent)) fail('Security check failed. Refresh the page and try again.', 403);
    }
    // Sliding session: active users get a fresh token when half the lifetime has passed
    if ($c['exp'] - time() < JWT_TTL / 2) auth_issue((int)$c['sub'], $c);
    return (int)$c['sub'];
}

// Logout: blacklist this token's id until it would have expired, then delete the cookie
function auth_revoke_current(): void {
    if ($c = auth_claims()) {
        try {
            q('DELETE FROM revoked_tokens WHERE expires_at < NOW()');
            q('INSERT IGNORE INTO revoked_tokens (jti, expires_at) VALUES (?, FROM_UNIXTIME(?))', [$c['jti'], (int)$c['exp']]);
        } catch (Throwable $e) { error_log($e); }
    }
    setcookie(AUTH_COOKIE, '', ['expires' => time() - 3600, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax']);
}
