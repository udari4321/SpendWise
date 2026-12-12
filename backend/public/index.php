<?php
// API entry point. Start with:  php -S localhost:8000 -t public public/index.php
require __DIR__ . '/../src/bootstrap.php';
dispatch(require __DIR__ . '/../src/routes/api.php');
