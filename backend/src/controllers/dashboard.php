<?php
/* Dashboard summary */

function dashboard() {
    $uid = require_auth();
    [$ms, $me] = period_range('this_month');
    $today = date('Y-m-d');
    $t = totals($uid);
    $todayRow = q('SELECT COALESCE(SUM(amount),0) AS total, COUNT(*) AS n FROM expenses WHERE user_id=? AND expense_date=?', [$uid, $today])->fetch();
    $recent = q('SELECT e.expense_id AS id, e.name, e.amount, c.name AS category, c.icon, e.expense_date AS date
                 FROM expenses e JOIN categories c ON c.category_id=e.category_id
                 WHERE e.user_id=? ORDER BY e.expense_date DESC, e.expense_id DESC LIMIT 5', [$uid])->fetchAll();
    foreach ($recent as &$r) $r['amount'] = (float)$r['amount'];
    $cats = category_totals($uid, $ms, $me);
    $total = array_sum(array_column($cats, 'total'));
    foreach ($cats as &$c) $c['percent'] = pct($c['total'], $total);
    json_out([
        'balance' => $t['balance'],
        'savings' => $t['savings'],
        'month_income' => income_between($uid, $ms, $me),
        'month_expenses' => $total,
        'today_total' => (float)$todayRow['total'], 'today_count' => (int)$todayRow['n'],
        'budgets' => budget_overview($uid),
        'recent' => $recent,
        'categories' => $cats,
        'unread' => (int)q('SELECT COUNT(*) FROM notifications WHERE user_id=? AND is_read=0', [$uid])->fetchColumn(),
    ]);
}
