<?php
/* JSON responses and request body */

function json_out($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(string $msg, int $code = 400, array $errors = []): void {
    json_out(['error' => $msg, 'errors' => $errors], $code);
}

function body(): array {
    static $b = null;
    if ($b === null) {
        $d = json_decode(file_get_contents('php://input') ?: '', true);
        $b = is_array($d) ? $d : [];
    }
    return $b;
}
