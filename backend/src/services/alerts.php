<?php
/* Budget alert notifications (75% / 90% / 100%) */

function notify(int $uid, string $message, string $type, string $key): void {
    q('INSERT IGNORE INTO notifications (user_id, message, type, dedupe_key) VALUES (?,?,?,?)', [$uid, $message, $type, $key]);
}

function check_budget_alerts(int $uid): void {
    if (!(int)q('SELECT notifications_enabled FROM users WHERE user_id=?', [$uid])->fetchColumn()) return;
    foreach (budget_overview($uid) as $period => $b) {
        if (!$b) continue;
        $items = [[ucfirst($period) . ' budget', $b['percent'], $b['spent'], $b['amount'], $period]];
        foreach ($b['categories'] as $c) {
            $items[] = [$c['name'] . ' (' . $period . ')', $c['percent'], $c['spent'], $c['allocated'], 'cat' . $c['category_id'] . $period];
        }
        foreach ($items as [$label, $percent, $spent, $limit, $id]) {
            $t = $percent >= 100 ? 100 : ($percent >= 90 ? 90 : ($percent >= 75 ? 75 : 0));
            if (!$t) continue;
            $msg = $t >= 100
                ? "$label exceeded: " . rs($spent) . ' spent of ' . rs($limit) . '.'
                : "$label reached $t%: " . rs($spent) . ' spent of ' . rs($limit) . '.';
            notify($uid, $msg, $t >= 100 ? 'danger' : 'warning', "$id:{$b['start']}:$t");
        }
    }
}
