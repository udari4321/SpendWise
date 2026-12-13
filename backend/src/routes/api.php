<?php
// Route table: [HTTP method, path pattern, handler function]. Handlers live in src/controllers.
return [
    // Auth & profile
    ['POST', '/auth/register', 'auth_register'], ['POST', '/auth/login', 'auth_login'],
    ['POST', '/auth/logout', 'auth_logout'],     ['GET',  '/auth/me', 'auth_me'],
    ['POST', '/auth/forgot', 'auth_forgot'],     ['POST', '/auth/reset', 'auth_reset'],
    ['PUT',  '/profile', 'profile_update'],      ['PUT',  '/profile/password', 'password_change'],

    // Categories
    ['GET', '/categories', 'categories_list'],           ['POST', '/categories', 'categories_create'],
    ['PUT', '/categories/(\d+)', 'categories_update'],   ['DELETE', '/categories/(\d+)', 'categories_delete'],

    // Expenses
    ['GET', '/expenses', 'expenses_list'],           ['POST', '/expenses', 'expenses_create'],
    ['PUT', '/expenses/(\d+)', 'expenses_update'],   ['DELETE', '/expenses/(\d+)', 'expenses_delete'],

    // Income
    ['GET', '/income', 'income_list'],           ['POST', '/income', 'income_create'],
    ['PUT', '/income/(\d+)', 'income_update'],   ['DELETE', '/income/(\d+)', 'income_delete'],

    // Budgets
    ['GET', '/budgets', 'budgets_get'], ['PUT', '/budgets', 'budgets_save'], ['DELETE', '/budgets/(\w+)', 'budgets_delete'],

    // Savings
    ['GET', '/savings/goals', 'goals_list'],                 ['POST', '/savings/goals', 'goals_create'],
    ['PUT', '/savings/goals/(\d+)', 'goals_update'],         ['DELETE', '/savings/goals/(\d+)', 'goals_delete'],
    ['POST', '/savings/goals/(\d+)/contributions', 'contributions_create'],
    ['GET', '/savings/history', 'savings_history'],          ['DELETE', '/savings/contributions/(\d+)', 'contributions_delete'],

    // Notifications
    ['GET', '/notifications', 'notifications_list'], ['POST', '/notifications/read-all', 'notifications_read_all'],['POST', '/notifications/(\d+)/read', 'notification_read'],

    // Dashboard, analytics, insights, reports
    ['GET', '/dashboard', 'dashboard'], ['GET', '/analytics', 'analytics'],
    ['GET', '/insights', 'insights'],   ['GET', '/reports', 'reports'],
];
