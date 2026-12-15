<?php
/* Period reports */

function reports() {
    $uid = require_auth();
    $from = valid_date($_GET['from'] ?? null) ? $_GET['from'] : period_range('this_year')[0];
    $to = valid_date($_GET['to'] ?? null) ? $_GET['to'] : period_range('this_year')[1];
    if ($from > $to) fail('The start date must be before the end date.', 422);

    $exp = array_column(q("SELECT DATE_FORMAT(expense_date,'%Y-%m') AS m, SUM(amount) AS t FROM expenses WHERE user_id=? AND expense_date BETWEEN ? AND ? GROUP BY m", [$uid, $from, $to])->fetchAll(), 't', 'm');
    $inc = array_column(q("SELECT DATE_FORMAT(received_date,'%Y-%m') AS m, SUM(amount) AS t FROM income WHERE user_id=? AND received_date BETWEEN ? AND ? GROUP BY m", [$uid, $from, $to])->fetchAll(), 't', 'm');
    // savings added to goals, per month
    $sav = array_column(q("SELECT DATE_FORMAT(t.transaction_date,'%Y-%m') AS m, SUM(t.amount) AS tt
                           FROM savings_transactions t JOIN savings_goals g ON g.goal_id=t.goal_id
                           WHERE g.user_id=? AND t.transaction_date BETWEEN ? AND ? GROUP BY m", [$uid, $from, $to])->fetchAll(), 'tt', 'm');

    $months = []; $cur = new DateTime(substr($from, 0, 7) . '-01'); $end = new DateTime(substr($to, 0, 7) . '-01');
    for ($i = 0; $cur <= $end && $i < 36; $i++, $cur->modify('+1 month')) {
        $m = $cur->format('Y-m');
        $months[] = [
            'month' => $m, 'label' => $cur->format('M Y'),
            'income' => (float)($inc[$m] ?? 0), 'expenses' => (float)($exp[$m] ?? 0), 'savings' => (float)($sav[$m] ?? 0),
        ];
    }

    // savings per goal in this date range
    $byGoal = q('SELECT g.goal_id, g.name, SUM(t.amount) AS total
                 FROM savings_transactions t JOIN savings_goals g ON g.goal_id=t.goal_id
                 WHERE g.user_id=? AND t.transaction_date BETWEEN ? AND ?
                 GROUP BY g.goal_id, g.name ORDER BY total DESC', [$uid, $from, $to])->fetchAll();
    foreach ($byGoal as &$g) { $g['goal_id'] = (int)$g['goal_id']; $g['total'] = (float)$g['total']; }
    unset($g);
    $ts = array_sum(array_column($byGoal, 'total'));

    $cats = category_totals($uid, $from, $to);
    $te = array_sum(array_column($cats, 'total')); $ti = income_between($uid, $from, $to);
    foreach ($cats as &$c) $c['percent'] = pct($c['total'], $te);
    unset($c);

    json_out([
        'from' => $from, 'to' => $to,
        'income' => $ti, 'expenses' => $te, 'savings' => $ts,
        'net' => round($ti - $te - $ts, 2),          // what is left after expenses and savings
        'months' => $months, 'categories' => $cats, 'savings_by_goal' => $byGoal,
    ]);
}