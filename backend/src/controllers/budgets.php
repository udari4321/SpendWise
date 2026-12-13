<?php
/* Budgets and category budgets */

function budgets_get() {
    json_out(['budgets' => budget_overview(require_auth())]);
}

function budgets_save() {
    $uid = require_auth(); $d = body();
    $period = (string)($d['period'] ?? '');
    if (!in_array($period, ['daily', 'weekly', 'monthly'], true)) fail('Choose daily, weekly or monthly.', 422);
    $amount = money($d['amount'] ?? null);
        if ($e = amount_error($d['amount'] ?? null)) fail($e, 422, ['amount' => $e]);
    $amount = money($d['amount'] ?? null);
    if (!$amount) fail('Amount must be at least 0.01.', 422, ['amount' => 'Amount must be at least 0.01.']);
    $cats = []; $sum = 0.0;
    foreach ((array)($d['categories'] ?? []) as $c) {
        $a = money($c['amount'] ?? null);
        if (!$a) continue; // blank = no allocation
        $cid = (int)($c['category_id'] ?? 0);
        if (!category_ok($uid, $cid)) fail('Unknown category in allocation.', 422);
        $cats[$cid] = $a; $sum += $a;
    }
    if ($sum > $amount + 0.001) {
        fail('Category amounts (' . rs($sum) . ') are more than the total budget (' . rs($amount) . ').', 422, ['categories' => 'Category amounts exceed the total budget.']);
    }
    $pdo = db(); $pdo->beginTransaction();
    try {
        q('INSERT INTO budgets (user_id, period, amount) VALUES (?,?,?) ON DUPLICATE KEY UPDATE amount=VALUES(amount)', [$uid, $period, $amount]);
        $bid = (int)q('SELECT budget_id FROM budgets WHERE user_id=? AND period=?', [$uid, $period])->fetchColumn();
        q('DELETE FROM category_budgets WHERE budget_id=?', [$bid]);
        foreach ($cats as $cid => $a) q('INSERT INTO category_budgets (budget_id, category_id, allocated_amount) VALUES (?,?,?)', [$bid, $cid, $a]);
        $pdo->commit();
    } catch (Throwable $e) { $pdo->rollBack(); throw $e; }
    check_budget_alerts($uid);
    json_out(['budgets' => budget_overview($uid)]);
}

function budgets_delete($period) {
    $uid = require_auth();
    q('DELETE FROM budgets WHERE user_id=? AND period=?', [$uid, $period]);
    json_out(['ok' => true]);
}
