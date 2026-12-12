<?php
/* Brute-force protection for the login form */

function client_ip(): string { return substr((string)($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'), 0, 45); }

function login_locked(string $email): bool {
  try {
    $w = 'created_at > DATE_SUB(NOW(), INTERVAL ' . (int)LOGIN_LOCK_MINUTES . ' MINUTE)';
    $perEmail = (int)q("SELECT COUNT(*) FROM login_attempts WHERE email=? AND ip=? AND $w", [$email, client_ip()])->fetchColumn();
    $perIp = (int)q("SELECT COUNT(*) FROM login_attempts WHERE ip=? AND $w", [client_ip()])->fetchColumn();
    return $perEmail >= LOGIN_MAX_ATTEMPTS || $perIp >= LOGIN_MAX_ATTEMPTS * 4;
  } catch (Throwable $e) { error_log($e); return false; }
}
function login_failed(string $email): void {
    try { q('INSERT INTO login_attempts (email, ip) VALUES (?, ?)', [mb_substr($email, 0, 190), client_ip()]); } catch (Throwable $e) { error_log($e); }
}
function login_cleared(string $email): void {
    try { q('DELETE FROM login_attempts WHERE email=? AND ip=?', [$email, client_ip()]); } catch (Throwable $e) { error_log($e); }
}
