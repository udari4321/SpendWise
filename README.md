# SpendWise – React + PHP + MySQL

## Where to find things
```
spendwise/
├── database/
│   ├── schema.sql                   full database (import once on a new install)
├── backend/                         PHP REST API
│   ├── config/config.php            DB login, debug flag, payment methods
│   ├── public/index.php             entry point (4 lines)
│   └── src/
│       ├── bootstrap.php            loads everything, starts session
│       ├── routes/api.php           ALL endpoints in one table
│       ├── core/                    database, response, validation, format, dates, router,
│       │                            jwt (token encode/verify), auth_guard (login check, CSRF, logout)
│       ├── services/                totals (balance), budget_service, alerts, users, login_throttle
│       └── controllers/             one file per feature:
│           auth, profile, categories, expenses, income, budgets,
│           goals, contributions, notifications,
│           dashboard, analytics, insights, reports
└── frontend/                        React (Vite)   "@/" = src/
    └── src/
        ├── api/                     one file per backend resource
        ├── context/AuthContext.jsx  logged-in user
        ├── hooks/                   useLoad, useSubmit
        ├── utils/                   format, dates, constants
        ├── assets/                  login & register pictures (replace the .svg files with your own)
        ├── charts/                  Chart.js setup
        ├── styles/                  base, forms, layout, cards, data, modal, auth, landing, responsive
        ├── routes/                  route table + login guards
        ├── components/
        │   ├── common/              Field, Modal, Progress, Notice, Empty, PageHead, Loading, FormActions
        │   ├── charts/DonutChart.jsx
        │   └── layout/              AppLayout, Sidebar, Topbar, navItems
        └── features/                one folder per page (page file + small parts)
            landing, auth, dashboard, expenses, categories, budget,
            alerts, analytics, insights, savings, income, reports, profile
```
Rule of thumb: to change a page, open `features/<page>/`. To change an endpoint, open
`backend/src/controllers/<feature>.php`.

## Run
1. Start MySQL (XAMPP Control Panel).
2. phpMyAdmin -> Import -> `database/schema.sql`.
3. Edit `backend/config/config.php` if your MySQL user/password differ.
4. Terminal 1:  `cd backend` then `php -S localhost:8000 -t public public/index.php`
5. Terminal 2:  `cd frontend` then `npm install` then `npm run dev`
6. Open http://localhost:5173

## Security built in
- **JWT login (HS256)** stored in an HttpOnly cookie, so JavaScript cannot read it. Secret is generated
  automatically in `backend/config/jwt_secret.key` (never share or commit it).
- **Session handling:** token lasts 2 hours and renews while you are active; hard limit 12 hours;
  logout blacklists the token; changing/resetting a password signs out all other devices
  (the token carries a fingerprint of the password hash).
- **CSRF protection:** every change request must carry the `X-CSRF-Token` from the login response.
- **Brute-force protection:** 5 wrong passwords per email+IP locks login for 15 minutes.
- Passwords hashed with `password_hash`; all SQL is prepared; every query is limited to the logged-in user;
  security headers; request size limit; errors hidden from the browser.
- For real hosting: use HTTPS (cookie becomes `Secure` automatically) and set `APP_DEBUG` to `false`.

## Database
Only `database/schema.sql` is needed. Two tiny security tables (logout list, login attempts) are created
automatically the first time the API runs, so an already-imported database needs no changes.
