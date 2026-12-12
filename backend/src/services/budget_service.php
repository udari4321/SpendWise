<?php
/* Budget progress calculations */

function budget_status(float $p): string {
    if ($p >= 100) return 'exceeded';
    if ($p >= 90) return 'danger';
    if ($p >= 75) return 'warning';
    return 'ok';
}

function budget_overview(int $uid): array {
    $out = [];
    foreach (['daily', 'weekly', 'monthly'] as $period) {
        [$s, $e] = period_range($period);
        $b = q('SELECT budget_id, amount FROM budgets WHERE user_id=? AND period=?', [$uid, $period])->fetch();
        if (!$b) { $out[$period] = null; continue; }
        $amount = (float)$b['amount'];
        $spent = spent_between($uid, $s, $e);
        $cats = q('SELECT cb.category_id, cb.allocated_amount, c.name, c.icon
                   FROM category_budgets cb JOIN categories c ON c.category_id=cb.category_id
                   WHERE cb.budget_id=? ORDER BY c.name', [$b['budget_id']])->fetchAll();
        foreach ($cats as &$c) {
            $c['category_id'] = (int)$c['category_id'];
            $c['allocated'] = (float)$c['allocated_amount']; unset($c['allocated_amount']);
            $c['spent'] = spent_between($uid, $s, $e, $c['category_id']);
            $c['percent'] = pct($c['spent'], $c['allocated']);
            $c['status'] = budget_status($c['percent']);
        }
        $p = pct($spent, $amount);
        $out[$period] = [
            'budget_id' => (int)$b['budget_id'], 'period' => $period, 'amount' => $amount, 'spent' => $spent,
            'remaining' => round($amount - $spent, 2), 'percent' => $p, 'status' => budget_status($p),
            'start' => $s, 'end' => $e, 'categories' => $cats,
        ];
    }
    return $out;
}
