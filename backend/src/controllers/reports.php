<?php
/* Period reports */

function reports() {
    $uid = require_auth();
    $from = valid_date($_GET['from'] ?? null) ? $_GET['from'] : period_range('this_year')[0];
    $to = valid_date($_GET['to'] ?? null) ? $_GET['to'] : period_range('this_year')[1];
    if ($from > $to) fail('The start date must be before the end date.', 422);
    $exp = array_column(q("SELECT DATE_FORMAT(expense_date,'%Y-%m') AS m, SUM(amount) AS t FROM expenses WHERE user_id=? AND expense_date BETWEEN ? AND ? GROUP BY m", [$uid, $from, $to])->fetchAll(), 't', 'm');
    $inc = array_column(q("SELECT DATE_FORMAT(received_date,'%Y-%m') AS m, SUM(amount) AS t FROM income WHERE user_id=? AND received_date BETWEEN ? AND ? GROUP BY m", [$uid, $from, $to])->fetchAll(), 't', 'm');
    $months = []; $cur = new DateTime(substr($from, 0, 7) . '-01'); $end = new DateTime(substr($to, 0, 7) . '-01');
    for ($i = 0; $cur <= $end && $i < 36; $i++, $cur->modify('+1 month')) {
        $m = $cur->format('Y-m');
        $months[] = ['month' => $m, 'label' => $cur->format('M Y'), 'income' => (float)($inc[$m] ?? 0), 'expenses' => (float)($exp[$m] ?? 0)];
    }
    $cats = category_totals($uid, $from, $to);
    $te = array_sum(array_column($cats, 'total')); $ti = income_between($uid, $from, $to);
    foreach ($cats as &$c) $c['percent'] = pct($c['total'], $te);
    json_out(['from' => $from, 'to' => $to, 'income' => $ti, 'expenses' => $te, 'net' => round($ti - $te, 2), 'months' => $months, 'categories' => $cats]);
}
