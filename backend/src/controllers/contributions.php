<?php
/* Savings contributions and history */

function contributions_create($id) {
    $uid = require_auth(); $id = (int)$id; $d = body(); $err = [];
    $goal = goals_with_progress($uid, $id)[0] ?? null;
    if (!$goal) fail('Goal not found.', 404);

    $amount = money($d['amount'] ?? null);
    $date = (string)($d['date'] ?? '');
    $desc = trim((string)($d['description'] ?? ''));

    if ($e = amount_error($d['amount'] ?? null)) $err['amount'] = $e;
    elseif (!$amount) $err['amount'] = 'Amount must be at least 0.01.';
    elseif ($goal['remaining'] <= 0) $err['amount'] = 'This goal is already fully funded.';
    elseif ($amount > $goal['remaining'] + 0.001) {
        $err['amount'] = 'This goal needs only ' . rs($goal['remaining']) . ' more. Enter ' . rs($goal['remaining']) . ' or less.';
    }
    elseif ($amount > totals($uid)['balance']) {
        $err['amount'] = 'Your available balance is ' . rs(totals($uid)['balance']) . '. Add income first or enter a smaller amount.';
    }
    if (!valid_date($date)) $err['date'] = 'Choose a valid date.';
    if (mb_strlen($desc) > 255) $err['description'] = 'Keep the description under 255 characters.';
    if ($err) fail('Please fix the highlighted fields.', 422, $err);

    q('INSERT INTO savings_transactions (goal_id, amount, transaction_date, description) VALUES (?,?,?,?)', [$id, $amount, $date, $desc ?: null]);
    $newId = (int)db()->lastInsertId();
    goal_refresh_status($id);

    $g = goals_with_progress($uid, $id)[0];
    $completed = $g['status'] === 'completed';
    if ($completed) {
        $msg = '🎉 Goal reached! "' . $g['name'] . '" is fully funded (' . rs($g['target_amount']) . ').';
        notify($uid, $msg, 'info', "goal{$id}:done:$newId");   // also appears in Alert history
    } else {
        $msg = 'Saved ' . rs($amount) . ' to "' . $g['name'] . '". ' . rs($g['remaining']) . ' left to reach your goal.';
    }
    json_out(['id' => $newId, 'completed' => $completed, 'remaining' => $g['remaining'], 'message' => $msg], 201);
}

function savings_history() {
    $uid = require_auth();
    $w = 'g.user_id=?'; $p = [$uid];
    if (!empty($_GET['goal_id'])) { $w .= ' AND g.goal_id=?'; $p[] = (int)$_GET['goal_id']; }
    $rows = q("SELECT t.transaction_id AS id, g.goal_id, g.name AS goal, t.amount, t.transaction_date AS date, t.description
               FROM savings_transactions t JOIN savings_goals g ON g.goal_id=t.goal_id
               WHERE $w ORDER BY t.transaction_date DESC, t.transaction_id DESC", $p)->fetchAll();
    foreach ($rows as &$r) { $r['id'] = (int)$r['id']; $r['amount'] = (float)$r['amount']; }
    json_out(['items' => $rows]);
}

function contributions_delete($id) {
    $uid = require_auth();
    $gid = q('SELECT g.goal_id FROM savings_transactions t JOIN savings_goals g ON g.goal_id=t.goal_id WHERE t.transaction_id=? AND g.user_id=?', [(int)$id, $uid])->fetchColumn();
    if (!$gid) fail('Savings entry not found.', 404);
    q('DELETE FROM savings_transactions WHERE transaction_id=?', [(int)$id]);
    goal_refresh_status((int)$gid);
    json_out(['ok' => true]);
}