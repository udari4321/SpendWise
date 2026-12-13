<?php
/* Register, login, logout, session check, password reset */

function auth_register() {
    $d = body(); $err = [];
    $name = trim((string)($d['full_name'] ?? ''));
    $email = strtolower(trim((string)($d['email'] ?? '')));
    $pw = (string)($d['password'] ?? '');
    if ($name === '' || mb_strlen($name) > 100) $err['full_name'] = 'Enter your full name (up to 100 characters).';
    if (!valid_email($email)) $err['email'] = 'Enter a valid email address.';
    elseif (q('SELECT 1 FROM users WHERE email=?', [$email])->fetchColumn()) $err['email'] = 'An account with this email already exists. Try logging in.';
    if ($e = password_error($pw)) $err['password'] = $e;
    elseif ($pw !== (string)($d['confirm_password'] ?? '')) $err['confirm_password'] = 'Passwords do not match.';
    if ($err) fail('Please fix the highlighted fields.', 422, $err);

    q('INSERT INTO users (full_name, email, password_hash) VALUES (?,?,?)', [$name, $email, password_hash($pw, PASSWORD_DEFAULT)]);
    $id = (int)db()->lastInsertId();
    json_out(['user' => user_public(get_user($id)), 'csrf' => auth_issue($id)], 201);
}

function auth_login() {
    $d = body();
    $email = strtolower(trim((string)($d['email'] ?? '')));
        $err = [];
    if ($email === '') $err['email'] = 'Email is required.';
    if ((string)($d['password'] ?? '') === '') $err['password'] = 'Password is required.';
    if ($err) fail('Please fill in the required fields.', 422, $err);
    if (login_locked($email)) {
        fail('Too many failed attempts. Please wait ' . LOGIN_LOCK_MINUTES . ' minutes and try again.', 429);
    }
    $u = q('SELECT * FROM users WHERE email=?', [$email])->fetch();
    // Always run one hash operation so response time does not reveal whether the email exists
    $hash = $u ? $u['password_hash'] : password_hash('not-a-real-password', PASSWORD_DEFAULT);
    $ok = password_verify((string)($d['password'] ?? ''), $hash);
    if (!$u || !$ok) {
        login_failed($email);
        fail('Email or password is incorrect.', 401);
    }
    login_cleared($email);
    if (password_needs_rehash($u['password_hash'], PASSWORD_DEFAULT)) {
        q('UPDATE users SET password_hash=? WHERE user_id=?', [password_hash((string)$d['password'], PASSWORD_DEFAULT), $u['user_id']]);
    }
    json_out(['user' => user_public($u), 'csrf' => auth_issue((int)$u['user_id'])]);
}

function auth_logout() {
    auth_revoke_current();
    json_out(['ok' => true]);
}

function auth_me() {
    $uid = require_auth();
    json_out(['user' => user_public(get_user($uid)), 'csrf' => auth_claims()['csrf']]);
}

function auth_forgot() {
    $email = strtolower(trim((string)(body()['email'] ?? '')));
    $u = q('SELECT user_id FROM users WHERE email=?', [$email])->fetch();
    $res = ['message' => 'If that email is registered, a reset link has been created.'];
    if ($u) {
        $token = bin2hex(random_bytes(32));
        q('INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?,?,DATE_ADD(NOW(), INTERVAL 1 HOUR))',
          [$u['user_id'], hash('sha256', $token)]);
        // No mail server in this project: in debug mode the link is returned so you can test the flow.
        if (APP_DEBUG) $res['reset_link'] = '/reset?token=' . $token;
    }
    json_out($res);
}

function auth_reset() {
    $d = body();
    $pw = (string)($d['password'] ?? '');
    if ($e = password_error($pw)) fail($e, 422, ['password' => $e]);
    $row = q('SELECT reset_id, user_id FROM password_resets WHERE token_hash=? AND used=0 AND expires_at > NOW()',
             [hash('sha256', (string)($d['token'] ?? ''))])->fetch();
    if (!$row) fail('This reset link is invalid or has expired. Request a new one.', 400);
    // the new password also signs the user out everywhere (token fingerprint changes)
    q('UPDATE users SET password_hash=? WHERE user_id=?', [password_hash($pw, PASSWORD_DEFAULT), $row['user_id']]);
    q('UPDATE password_resets SET used=1 WHERE reset_id=?', [$row['reset_id']]);
    json_out(['ok' => true]);
}
