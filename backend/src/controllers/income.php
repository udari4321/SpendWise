<?php
/* Income */

function income_input(): array {
    $d = body(); $err = [];
    $source = trim((string)($d['source'] ?? ''));
    $amount = money($d['amount'] ?? null);
    $date = (string)($d['date'] ?? '');
    $desc = trim((string)($d['description'] ?? ''));
    if ($source === '' || mb_strlen($source) > 100) $err['source'] = 'Enter a source up to 100 characters.';
    if ($e = amount_error($d['amount'] ?? null)) $err['amount'] = $e;
    elseif (!$amount) $err['amount'] = 'Amount must be at least 0.01.';
    if (!valid_date($date)) $err['date'] = 'Choose a valid date.';
    if (mb_strlen($desc) > 255) $err['description'] = 'Keep the description under 255 characters.';
    if ($err) fail('Please fix the highlighted fields.', 422, $err);
    return [$source, $amount, $date, $desc ?: null];
}

function income_list() {
    $uid = require_auth();
    $rows = q('SELECT income_id AS id, source, amount, received_date AS date, description FROM income
               WHERE user_id=? ORDER BY received_date DESC, income_id DESC', [$uid])->fetchAll();
    foreach ($rows as &$r) { $r['id'] = (int)$r['id']; $r['amount'] = (float)$r['amount']; }
    $by = q('SELECT source, SUM(amount) AS total FROM income WHERE user_id=? GROUP BY source ORDER BY total DESC', [$uid])->fetchAll();
    foreach ($by as &$b) $b['total'] = (float)$b['total'];
    json_out(['items' => $rows, 'sources' => $by]);
}

function income_create() {
    $uid = require_auth();
    [$s, $a, $d, $desc] = income_input();
    q('INSERT INTO income (user_id, source, amount, received_date, description) VALUES (?,?,?,?,?)', [$uid, $s, $a, $d, $desc]);
    json_out(['id' => (int)db()->lastInsertId()], 201);
}

function income_update($id) {
    $uid = require_auth();
    [$s, $a, $d, $desc] = income_input();
    $st = q('UPDATE income SET source=?, amount=?, received_date=?, description=? WHERE income_id=? AND user_id=?', [$s, $a, $d, $desc, (int)$id, $uid]);
    if (!$st->rowCount() && !q('SELECT 1 FROM income WHERE income_id=? AND user_id=?', [(int)$id, $uid])->fetchColumn()) fail('Income record not found.', 404);
    json_out(['ok' => true]);
}

function income_delete($id) {
    $uid = require_auth();
    $t = totals($uid);
    $amt = (float)q('SELECT amount FROM income WHERE income_id=? AND user_id=?', [(int)$id, $uid])->fetchColumn();
    if (!$amt) fail('Income record not found.', 404);
    if ($t['balance'] - $amt < 0) fail('Deleting this income would make your available balance negative. Remove related expenses or savings first.', 409);
    q('DELETE FROM income WHERE income_id=? AND user_id=?', [(int)$id, $uid]);
    json_out(['ok' => true]);
}
