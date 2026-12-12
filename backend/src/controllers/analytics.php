<?php
/* Spending analytics */

function analytics() {
    $uid = require_auth();
    $period = (string)($_GET['period'] ?? 'this_month');
    [$s, $e] = period_range($period);
    [$ps, $pe] = previous_range($period);
    $cats = category_totals($uid, $s, $e);
    $total = array_sum(array_column($cats, 'total'));
    foreach ($cats as &$c) $c['percent'] = pct($c['total'], $total);
    $week = array_fill(0, 7, 0.0);
    foreach (q('SELECT WEEKDAY(expense_date) AS w, SUM(amount) AS total FROM expenses WHERE user_id=? AND expense_date BETWEEN ? AND ? GROUP BY w', [$uid, $s, $e])->fetchAll() as $r) {
        $week[(int)$r['w']] = (float)$r['total'];
    }
    $prev = spent_between($uid, $ps, $pe);
    json_out([
        'period' => $period, 'from' => $s, 'to' => $e, 'total' => $total,
        'categories' => $cats, 'highest' => $cats[0] ?? null,
        'weekdays' => $week,
        'comparison' => ['current' => $total, 'previous' => $prev, 'change_percent' => $prev > 0 ? round(($total - $prev) / $prev * 100, 1) : null],
    ]);
}
