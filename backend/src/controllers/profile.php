<?php
/* Profile settings and password change */

function profile_update() {
    $uid = require_auth(); $d = body(); $err = [];
    $name = trim((string)($d['full_name'] ?? ''));
    $email = strtolower(trim((string)($d['email'] ?? '')));
    if ($name === '' || mb_strlen($name) > 100) $err['full_name'] = 'Enter your full name (up to 100 characters).';
    if (!valid_email($email)) $err['email'] = 'Enter a valid email address.';
    elseif (q('SELECT 1 FROM users WHERE email=? AND user_id<>?', [$email, $uid])->fetchColumn()) $err['email'] = 'That email is used by another account.';
    if ($err) fail('Please fix the highlighted fields.', 422, $err);
    q('UPDATE users SET full_name=?, email=?, notifications_enabled=?, dark_mode=? WHERE user_id=?',
      [$name, $email, empty($d['notifications_enabled']) ? 0 : 1, empty($d['dark_mode']) ? 0 : 1, $uid]);
    json_out(['user' => user_public(get_user($uid))]);
}

function password_change() {
    $uid = require_auth(); $d = body();
        $req = [];
    if ((string)($d['current_password'] ?? '') === '') $req['current_password'] = 'Current password is required.';
    if ((string)($d['new_password'] ?? '') === '') $req['new_password'] = 'New password is required.';
    if ($req) fail('Please fill in the required fields.', 422, $req);
    $u = get_user($uid);
    
    if (!password_verify((string)($d['current_password'] ?? ''), $u['password_hash'])) {
        fail('Your current password is incorrect.', 422, ['current_password' => 'Your current password is incorrect.']);
    }
    $pw = (string)($d['new_password'] ?? '');
    if ($e = password_error($pw)) fail($e, 422, ['new_password' => $e]);
    // A new password changes the token fingerprint, so other devices are signed out; this one gets a fresh token
    q('UPDATE users SET password_hash=? WHERE user_id=?', [password_hash($pw, PASSWORD_DEFAULT), $uid]);
    json_out(['ok' => true, 'csrf' => auth_issue($uid)]);
}
