<?php
/* User lookup helpers */

function user_public(array $u): array {
    return [
        'id' => (int)$u['user_id'], 'full_name' => $u['full_name'], 'email' => $u['email'],
        'currency' => $u['currency'], 'notifications_enabled' => (bool)$u['notifications_enabled'],
        'dark_mode' => (bool)$u['dark_mode'],
    ];
}

function get_user(int $uid): array {
    return q('SELECT * FROM users WHERE user_id=?', [$uid])->fetch();
}
