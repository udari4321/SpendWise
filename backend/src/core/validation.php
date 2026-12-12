<?php
/* Reusable input validation helpers */

function money($v): ?float {
    if (!is_numeric($v)) return null;
    $f = round((float)$v, 2);
    return ($f > 0 && $f <= 99999999.99) ? $f : null;
}

function valid_date($s): bool {
    if (!is_string($s)) return false;
    $d = DateTime::createFromFormat('Y-m-d', $s);
    return $d && $d->format('Y-m-d') === $s;
}

function valid_email(string $e): bool {
    return filter_var($e, FILTER_VALIDATE_EMAIL) !== false && mb_strlen($e) <= 190;
}

function password_error(string $p): ?string {
    if (strlen($p) < 8) return 'Use at least 8 characters.';
    if (strlen($p) > 72) return 'Use at most 72 characters.';
    if (!preg_match('/[A-Za-z]/', $p) || !preg_match('/\d/', $p)) return 'Include at least one letter and one number.';
    return null;
}

function category_ok(int $uid, int $cid): bool {
    return (bool)q('SELECT 1 FROM categories WHERE category_id=? AND (user_id IS NULL OR user_id=?)', [$cid, $uid])->fetchColumn();
}
