<?php
/* Categories */

function categories_list() {
    $uid = require_auth();
    $rows = q('SELECT category_id AS id, name, icon, (user_id IS NULL) AS is_system FROM categories
               WHERE user_id IS NULL OR user_id=? ORDER BY user_id IS NOT NULL, category_id', [$uid])->fetchAll();
    foreach ($rows as &$r) { $r['id'] = (int)$r['id']; $r['is_system'] = (bool)$r['is_system']; }
    json_out(['items' => $rows]);
}

function category_input(int $uid, ?int $ignoreId = null): array {
    $d = body();
    $name = trim((string)($d['name'] ?? ''));
    $icon = trim((string)($d['icon'] ?? '🏷️')) ?: '🏷️';
    if ($name === '' || mb_strlen($name) > 60) fail('Enter a category name up to 60 characters.', 422, ['name' => 'Enter a category name up to 60 characters.']);
    $dup = q('SELECT 1 FROM categories WHERE LOWER(name)=LOWER(?) AND (user_id IS NULL OR user_id=?) AND category_id<>?', [$name, $uid, $ignoreId ?? 0])->fetchColumn();
    if ($dup) fail('You already have a category with this name.', 422, ['name' => 'You already have a category with this name.']);
    return [$name, mb_substr($icon, 0, 8)];
}

function categories_create() {
    $uid = require_auth();
    [$name, $icon] = category_input($uid);
    q('INSERT INTO categories (user_id, name, icon) VALUES (?,?,?)', [$uid, $name, $icon]);
    json_out(['id' => (int)db()->lastInsertId()], 201);
}

function categories_update($id) {
    $uid = require_auth(); $id = (int)$id;
    if (!q('SELECT 1 FROM categories WHERE category_id=? AND user_id=?', [$id, $uid])->fetchColumn()) fail('Only your own categories can be changed.', 403);
    [$name, $icon] = category_input($uid, $id);
    q('UPDATE categories SET name=?, icon=? WHERE category_id=? AND user_id=?', [$name, $icon, $id, $uid]);
    json_out(['ok' => true]);
}

function categories_delete($id) {
    $uid = require_auth(); $id = (int)$id;
    if (!q('SELECT 1 FROM categories WHERE category_id=? AND user_id=?', [$id, $uid])->fetchColumn()) fail('Only your own categories can be removed.', 403);
    if (q('SELECT 1 FROM expenses WHERE category_id=? LIMIT 1', [$id])->fetchColumn()) {
        fail('This category has expenses recorded under it. Move or delete those expenses first.', 409);
    }
    q('DELETE FROM categories WHERE category_id=? AND user_id=?', [$id, $uid]);
    json_out(['ok' => true]);
}
