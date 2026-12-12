<?php
/* Creates the two small security tables automatically (logout list + login attempts).
   Your existing database does not need to be changed or re-imported. */

function ensure_security_tables(): void {
    $marker = __DIR__ . '/../../config/.security_tables_ready';
    if (is_file($marker) && trim((string)@file_get_contents($marker)) === DB_NAME) return;
    try {
        db()->exec("CREATE TABLE IF NOT EXISTS revoked_tokens (
            jti CHAR(32) PRIMARY KEY, expires_at DATETIME NOT NULL, INDEX (expires_at)
        ) ENGINE=InnoDB");
        db()->exec("CREATE TABLE IF NOT EXISTS login_attempts (
            attempt_id INT AUTO_INCREMENT PRIMARY KEY, email VARCHAR(190) NOT NULL, ip VARCHAR(45) NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            INDEX (email, ip, created_at), INDEX (ip, created_at)
        ) ENGINE=InnoDB");
        @file_put_contents($marker, DB_NAME);
    } catch (Throwable $e) {
        error_log($e);   // login still works; only logout-revocation and lockout are skipped
    }
}
