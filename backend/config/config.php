<?php
// ---- Edit these to match your MySQL setup (XAMPP default: user root, empty password) ----
define('DB_HOST', '127.0.0.1');
define('DB_PORT', '3306');
define('DB_NAME', 'spendwise');
define('DB_USER', 'root');
define('DB_PASS', '');

// When true, "forgot password" returns the reset link (no email server in this project).
// Set to false in production.
define('APP_DEBUG', true);

date_default_timezone_set('Asia/Colombo');
const PAYMENT_METHODS = ['Cash', 'Card', 'Bank Transfer', 'Online Payment', 'Other'];

// ---- Security settings ----
define('JWT_SECRET', '');            // leave empty: a random secret is created in config/jwt_secret.key on first run
define('JWT_ISSUER', 'spendwise');
define('JWT_TTL', 7200);             // token lifetime: 2 hours (renewed automatically while you are active)
define('JWT_MAX_SESSION', 43200);    // absolute limit: log in again after 12 hours
define('LOGIN_MAX_ATTEMPTS', 5);     // failed logins allowed per email+IP ...
define('LOGIN_LOCK_MINUTES', 15);    // ... within this many minutes
