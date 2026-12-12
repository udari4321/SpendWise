<?php
/* Rule-based spending insights */

function insights() {
    $uid = require_auth();
    [$s, $e] = period_range('this_month');
    [$ps, $pe] = period_range('last_month');
    $cur = category_totals($uid, $s, $e);
    $prev = category_totals($uid, $ps, $pe);
    $total = array_sum(array_column($cur, 'total'));
    $out = [];
    if ($total > 0) {
        $top = $cur[0]; $share = round(pct($top['total'], $total));
        $out[] = ['type' => 'tip', 'text' => "You spent $share% of this month's spending on {$top['name']}. Look for small savings there first."];
        $prevMap = array_column($prev, 'total', 'category_id');
        $best = null;
        foreach ($cur as $c) {
            $pv = $prevMap[$c['category_id']] ?? 0;
            if ($pv > 0) { $ch = ($c['total'] - $pv) / $pv * 100; if ($ch >= 10 && (!$best || $ch > $best[1])) $best = [$c['name'], $ch]; }
        }
        if ($best) $out[] = ['type' => 'trend', 'text' => "Your {$best[0]} spending is up " . round($best[1]) . '% compared with last month.'];
        $days = max(1, (int)date('j'));
        $out[] = ['type' => 'info', 'text' => 'You are spending about ' . rs(round($total / $days)) . " a day this month."];
    }
    $income = income_between($uid, $s, $e);
    if ($income > 0) {
        $kept = $income - $total;
        $out[] = $kept >= 0
            ? ['type' => 'success', 'text' => 'Great! You have kept ' . rs($kept) . " of this month's income."]
            : ['type' => 'warning', 'text' => 'You have spent ' . rs(-$kept) . " more than this month's income."];
    }
    foreach (budget_overview($uid) as $p => $b) {
        if ($b && $b['percent'] >= 75) {
            $out[] = ['type' => 'warning', 'text' => ucfirst($p) . " budget is " . round($b['percent']) . '% used. Consider reducing non-essential expenses.'];
        }
    }
    if (!$out) $out[] = ['type' => 'info', 'text' => 'Add a few expenses and some income to see personal insights here.'];
    json_out(['items' => $out]);
}
