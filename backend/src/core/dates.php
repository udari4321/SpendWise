<?php
/* Date range helpers (today, week, month, year) */

function period_range(string $period, ?DateTime $ref = null): array {
    $d = $ref ? clone $ref : new DateTime('today');
    switch ($period) {
        case 'daily': case 'today':
            $s = clone $d; $e = clone $d; break;
        case 'weekly': case 'this_week':
            $s = (clone $d)->modify('monday this week'); $e = (clone $s)->modify('+6 days'); break;
        case 'monthly': case 'this_month':
            $s = (clone $d)->modify('first day of this month'); $e = (clone $d)->modify('last day of this month'); break;
        case 'last_month':
            $s = (clone $d)->modify('first day of last month'); $e = (clone $d)->modify('last day of last month'); break;
        case 'this_year':
            $s = new DateTime($d->format('Y') . '-01-01'); $e = new DateTime($d->format('Y') . '-12-31'); break;
        default:
            fail('Unknown period.', 422);
    }
    return [$s->format('Y-m-d'), $e->format('Y-m-d')];
}

function previous_range(string $period): array {
    $t = new DateTime('today');
    switch ($period) {
        case 'today':      return period_range('today', (clone $t)->modify('-1 day'));
        case 'this_week':  return period_range('this_week', (clone $t)->modify('-7 days'));
        case 'this_month': return period_range('this_month', (clone $t)->modify('first day of last month'));
        case 'last_month': return period_range('this_month', (clone $t)->modify('first day of -2 months'));
        case 'this_year':  return period_range('this_year', (clone $t)->modify('-1 year'));
    }
    fail('Unknown period.', 422);
}
