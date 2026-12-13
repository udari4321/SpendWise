<?php
/* Expenses */

function expense_input(int $uid): array {
    $d = body(); $err = [];
    $name = trim((string)($d['name'] ?? ''));
    $amount = money($d['amount'] ?? null);
    $cid = (int)($d['category_id'] ?? 0);
    $date = (string)($d['date'] ?? '');
    $pm = (string)($d['payment_method'] ?? 'Cash');
    $desc = trim((string)($d['description'] ?? ''));
    if ($name === '' || mb_strlen($name) > 150) $err['name'] = 'Enter a name up to 150 characters.';
        if ($e = amount_error($d['amount'] ?? null)) $err['amount'] = $e;
    elseif (!$amount) $err['amount'] = 'Amount must be at least 0.01.';
    if (!category_ok($uid, $cid)) $err['category_id'] = 'Choose a category.';
    if (!valid_date($date)) $err['date'] = 'Choose a valid date.';
    if (!in_array($pm, PAYMENT_METHODS, true)) $err['payment_method'] = 'Choose a payment method.';
    if (mb_strlen($desc) > 255) $err['description'] = 'Keep the description under 255 characters.';
    if ($err) fail('Please fix the highlighted fields.', 422, $err);
    return [$name, $amount, $cid, $date, $pm, $desc ?: null];
}

function expenses_list() {
    $uid = require_auth();
    $where = ['e.user_id=?']; $p = [$uid];
    if (($s = trim((string)($_GET['q'] ?? ''))) !== '') {
        $where[] = '(e.name LIKE ? OR e.description LIKE ?)'; $p[] = "%$s%"; $p[] = "%$s%";
    }
    if (!empty($_GET['category_id'])) { $where[] = 'e.category_id=?'; $p[] = (int)$_GET['category_id']; }
    if (valid_date($_GET['from'] ?? null)) { $where[] = 'e.expense_date>=?'; $p[] = $_GET['from']; }
    if (valid_date($_GET['to'] ?? null)) { $where[] = 'e.expense_date<=?'; $p[] = $_GET['to']; }
    $w = implode(' AND ', $where);
    $col = ($_GET['sort'] ?? 'date') === 'amount' ? 'e.amount' : 'e.expense_date';
    $dir = ($_GET['dir'] ?? 'desc') === 'asc' ? 'ASC' : 'DESC';
    $per = 10; $page = max(1, (int)($_GET['page'] ?? 1));
    $total = (int)q("SELECT COUNT(*) FROM expenses e WHERE $w", $p)->fetchColumn();
    $sum = (float)q("SELECT COALESCE(SUM(e.amount),0) FROM expenses e WHERE $w", $p)->fetchColumn();
    $off = ($page - 1) * $per;
    $rows = q("SELECT e.expense_id AS id, e.name, e.amount, e.category_id, c.name AS category, c.icon,
                      e.expense_date AS date, e.payment_method, e.description
               FROM expenses e JOIN categories c ON c.category_id=e.category_id
               WHERE $w ORDER BY $col $dir, e.expense_id DESC LIMIT $per OFFSET $off", $p)->fetchAll();
    foreach ($rows as &$r) { $r['id'] = (int)$r['id']; $r['amount'] = (float)$r['amount']; }
    json_out(['items' => $rows, 'total' => $total, 'sum' => $sum, 'page' => $page, 'pages' => max(1, (int)ceil($total / $per))]);
}

function expenses_create() {
    $uid = require_auth();
    [$name, $amount, $cid, $date, $pm, $desc] = expense_input($uid);
    q('INSERT INTO expenses (user_id, category_id, name, amount, expense_date, payment_method, description) VALUES (?,?,?,?,?,?,?)',
      [$uid, $cid, $name, $amount, $date, $pm, $desc]);
    check_budget_alerts($uid);
    json_out(['id' => (int)db()->lastInsertId()], 201);
}

function expenses_update($id) {
    $uid = require_auth(); $id = (int)$id;
    if (!q('SELECT 1 FROM expenses WHERE expense_id=? AND user_id=?', [$id, $uid])->fetchColumn()) fail('Expense not found.', 404);
    [$name, $amount, $cid, $date, $pm, $desc] = expense_input($uid);
    q('UPDATE expenses SET category_id=?, name=?, amount=?, expense_date=?, payment_method=?, description=? WHERE expense_id=? AND user_id=?',
      [$cid, $name, $amount, $date, $pm, $desc, $id, $uid]);
    check_budget_alerts($uid);
    json_out(['ok' => true]);
}

function expenses_delete($id) {
    $uid = require_auth();
    $st = q('DELETE FROM expenses WHERE expense_id=? AND user_id=?', [(int)$id, $uid]);
    if (!$st->rowCount()) fail('Expense not found.', 404);
    json_out(['ok' => true]);
}
