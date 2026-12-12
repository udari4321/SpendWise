<?php
/* Number formatting helpers */

function rs(float $n): string {
    return 'Rs. ' . number_format($n, floor($n) == $n ? 0 : 2);
}

function pct(float $part, float $whole): float {
    return $whole > 0 ? round($part / $whole * 100, 1) : 0.0;
}
