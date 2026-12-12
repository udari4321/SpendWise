<?php
/* Totals and sums: balance, spending per period, per category */

function totals(int $uid): array {
    $inc = (float)q('SELECT COALESCE(SUM(amount),0) FROM income WHERE user_id=?', [$uid])->fetchColumn();
    $exp = (float)q('SELECT COALESCE(SUM(amount),0) FROM expenses WHERE user_id=?', [$uid])->fetchColumn();
    // Savings contributions are TRANSFERS out of spendable money, not expenses, so they are deducted once.
    $sav = (float)q('SELECT COALESCE(SUM(t.amount),0) FROM savings_transactions t JOIN savings_goals g ON g.goal_id=t.goal_id WHERE g.user_id=?', [$uid])->fetchColumn();
    return ['income' => $inc, 'expenses' => $exp, 'savings' => $sav, 'balance' => round($inc - $exp - $sav, 2)];
}

function spent_between(int $uid, string $from, string $to, ?int $cat = null): float {
    $sql = 'SELECT COALESCE(SUM(amount),0) FROM expenses WHERE user_id=? AND expense_date BETWEEN ? AND ?';
    $p = [$uid, $from, $to];
    if ($cat) { $sql .= ' AND category_id=?'; $p[] = $cat; }
    return (float)q($sql, $p)->fetchColumn();
}

function income_between(int $uid, string $from, string $to): float {
    return (float)q('SELECT COALESCE(SUM(amount),0) FROM income WHERE user_id=? AND received_date BETWEEN ? AND ?', [$uid, $from, $to])->fetchColumn();
}

function category_totals(int $uid, string $from, string $to): array {
    $rows = q('SELECT c.category_id, c.name, c.icon, SUM(e.amount) AS total
               FROM expenses e JOIN categories c ON c.category_id=e.category_id
               WHERE e.user_id=? AND e.expense_date BETWEEN ? AND ?
               GROUP BY c.category_id, c.name, c.icon ORDER BY total DESC', [$uid, $from, $to])->fetchAll();
    foreach ($rows as &$r) { $r['category_id'] = (int)$r['category_id']; $r['total'] = (float)$r['total']; }
    return $rows;
}
