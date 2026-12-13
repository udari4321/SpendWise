<?php
/* Savings goals */

function goals_with_progress(int $uid, ?int $only = null): array {
    $sql = 'SELECT g.goal_id AS id, g.name, g.target_amount, g.target_date, g.status, COALESCE(SUM(t.amount),0) AS saved
            FROM savings_goals g LEFT JOIN savings_transactions t ON t.goal_id=g.goal_id
            WHERE g.user_id=?' . ($only ? ' AND g.goal_id=' . (int)$only : '') . '
            GROUP BY g.goal_id, g.name, g.target_amount, g.target_date, g.status ORDER BY g.goal_id DESC';
    $rows = q($sql, [$uid])->fetchAll();
    foreach ($rows as &$r) {
        $r['id'] = (int)$r['id']; $r['target_amount'] = (float)$r['target_amount']; $r['saved'] = (float)$r['saved'];
        $r['remaining'] = max(0, round($r['target_amount'] - $r['saved'], 2));
        $r['percent'] = min(100, pct($r['saved'], $r['target_amount']));
    }
    return $rows;
}

function goal_input(): array {
    $d = body(); $err = [];
    $name = trim((string)($d['name'] ?? ''));
    $target = money($d['target_amount'] ?? null);
    $date = $d['target_date'] ?? null; $date = ($date === '' ? null : $date);
    if ($name === '' || mb_strlen($name) > 100) $err['name'] = 'Enter a goal name up to 100 characters.';
        if ($e = amount_error($d['target_amount'] ?? null)) $err['target_amount'] = $e;
    elseif (!$target) $err['target_amount'] = 'Amount must be at least 0.01.';
    if ($date !== null && !valid_date($date)) $err['target_date'] = 'Choose a valid deadline or leave it empty.';
    if ($err) fail('Please fix the highlighted fields.', 422, $err);
    return [$name, $target, $date];
}

function goal_refresh_status(int $goalId): void {
    q("UPDATE savings_goals g SET status = IF((SELECT COALESCE(SUM(amount),0) FROM savings_transactions WHERE goal_id=g.goal_id) >= g.target_amount, 'completed', 'active') WHERE g.goal_id=?", [$goalId]);
}

function goals_list() {
    $uid = require_auth();
    json_out(['items' => goals_with_progress($uid), 'balance' => totals($uid)['balance']]);
}

function goals_create() {
    $uid = require_auth(); [$n, $t, $d] = goal_input();
    q('INSERT INTO savings_goals (user_id, name, target_amount, target_date) VALUES (?,?,?,?)', [$uid, $n, $t, $d]);
    json_out(['id' => (int)db()->lastInsertId()], 201);
}

function goals_update($id) {
    $uid = require_auth(); [$n, $t, $d] = goal_input();
    if (!q('SELECT 1 FROM savings_goals WHERE goal_id=? AND user_id=?', [(int)$id, $uid])->fetchColumn()) fail('Goal not found.', 404);
    q('UPDATE savings_goals SET name=?, target_amount=?, target_date=? WHERE goal_id=? AND user_id=?', [$n, $t, $d, (int)$id, $uid]);
    goal_refresh_status((int)$id);
    json_out(['ok' => true]);
}

function goals_delete($id) {
    $uid = require_auth();
    $st = q('DELETE FROM savings_goals WHERE goal_id=? AND user_id=?', [(int)$id, $uid]); // contributions cascade back into available balance
    if (!$st->rowCount()) fail('Goal not found.', 404);
    json_out(['ok' => true]);
}
