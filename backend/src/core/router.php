<?php
/* Matches the request against the route table and calls the handler */
function dispatch(array $routes): void {
    $method = $_SERVER['REQUEST_METHOD'];
    $path = rtrim(preg_replace('#^/api#', '', parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH)), '/') ?: '/';

    if ($path === '/' || $path === '/ping') json_out(['app' => 'SpendWise API', 'status' => 'running']);

    foreach ($routes as [$m, $pattern, $handler]) {
        if ($m === $method && preg_match('#^' . $pattern . '$#', $path, $matches)) {
            array_shift($matches);
            $handler(...$matches);
            exit;
        }
    }
    fail('Endpoint not found.', 404);
}
