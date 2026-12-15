<?php
/* Notifications / alert history */

// Where should clicking this notification take the user?
function notification_link(?string $key): string {
    if (!$key) return '/alerts';
    // whole budget alert, e.g. "monthly:2026-12-01:90"
    if (preg_match('/^(daily|weekly|monthly):(\d{4}-\d{2}-\d{2}):\d+$/', $key, $m)) {
        return '/budget?period=' . $m[1];
    }
    // category budget alert, e.g. "cat3monthly:2026-12-01:75"
    if (preg_match('/^cat(\d+)(daily|weekly|monthly):(\d{4}-\d{2}-\d{2}):\d+$/', $key, $m)) {
        [$from, $to] = period_range($m[2], new DateTime($m[3]));
        return "/expenses?category_id={$m[1]}&from=$from&to=$to";
    }
        if (preg_match('/^goal\d+:done/', $key)) return '/savings';
    return '/alerts';
}

function notifications_list() {
    $uid = require_auth();
    $rows = q('SELECT notification_id AS id, message, type, dedupe_key, is_read, created_at FROM notifications WHERE user_id=? ORDER BY notification_id DESC LIMIT 50', [$uid])->fetchAll();
    foreach ($rows as &$r) {
        $r['id'] = (int)$r['id']; $r['is_read'] = (bool)$r['is_read'];
        $r['link'] = notification_link($r['dedupe_key']);
        unset($r['dedupe_key']);
    }
    $unread = (int)q('SELECT COUNT(*) FROM notifications WHERE user_id=? AND is_read=0', [$uid])->fetchColumn();
    json_out(['items' => $rows, 'unread' => $unread]);
}

function notifications_read_all() {
    q('UPDATE notifications SET is_read=1 WHERE user_id=?', [require_auth()]);
    json_out(['ok' => true]);
}

function notification_read($id) {
    q('UPDATE notifications SET is_read=1 WHERE notification_id=? AND user_id=?', [(int)$id, require_auth()]);
    json_out(['ok' => true]);
}