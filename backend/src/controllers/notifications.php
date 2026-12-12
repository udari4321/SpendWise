<?php
/* Notifications / alert history */

function notifications_list() {
    $uid = require_auth();
    $rows = q('SELECT notification_id AS id, message, type, is_read, created_at FROM notifications WHERE user_id=? ORDER BY notification_id DESC LIMIT 50', [$uid])->fetchAll();
    foreach ($rows as &$r) { $r['id'] = (int)$r['id']; $r['is_read'] = (bool)$r['is_read']; }
    $unread = (int)q('SELECT COUNT(*) FROM notifications WHERE user_id=? AND is_read=0', [$uid])->fetchColumn();
    json_out(['items' => $rows, 'unread' => $unread]);
}

function notifications_read_all() {
    q('UPDATE notifications SET is_read=1 WHERE user_id=?', [require_auth()]);
    json_out(['ok' => true]);
}
