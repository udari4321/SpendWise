# SpendWise – Personal Finance Management System

## Project Overview

SpendWise is a web-based Personal Finance Management System that helps users track income and expenses, monitor budgets, manage savings goals and understand their financial activity through an interactive dashboard and reports.

## Key Features

- **User Authentication:** Registration, login, logout, password reset and profile management.
- **Dashboard:** Overview of important financial information.
- **Income Management:** Record and manage income transactions.
- **Expense Management:** Record, update and manage daily expenses.
- **Category Management:** Organize transactions using categories.
- **Budget Management:** Create and monitor budgets.
- **Savings Goals:** Set goals and track contributions towards them.
- **Financial Reports:** Summarize a chosen date range, then print it or save it as a PDF.
- **Analytics and Insights:** Visualize data with charts and summaries.
- **Notifications and Alerts:** Receive relevant financial alerts.

## Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React 18, React Router, JavaScript, HTML5, CSS3, Vite 5, Chart.js |
| Backend | PHP, PHP REST API, PDO |
| Database | MySQL |
| Tools | Visual Studio Code, XAMPP, Git, GitHub, npm |

## Project Structure

```
spendwise/
├── documentation/                   project and testing documents (PDF)
├── database/
│   └── schema.sql                   full database (import once on a new install)
├── backend/                         PHP REST API
│   ├── config/config.php            DB login, debug flag, payment methods
│   ├── public/index.php             entry point
│   └── src/
│       ├── bootstrap.php            loads everything, starts session
│       ├── routes/api.php           all endpoints in one table
│       ├── core/                    database, response, validation, format, dates, router,
│       │                            jwt (token encode/verify), auth_guard (login check, CSRF, logout), security_tables
│       ├── services/                totals (balance), budget_service, alerts, users, login_throttle
│       └── controllers/             one file per feature:
│                                    auth, profile, categories, expenses, income, budgets,
│                                    goals, contributions, notifications,
│                                    dashboard, analytics, insights, reports
└── frontend/                        React (Vite), "@/" = src/
    └── src/
        ├── api/                     one file per backend resource
        ├── context/AuthContext.jsx  logged-in user
        ├── hooks/                   useLoad, useSubmit
        ├── utils/                   format, dates, constants
        ├── assets/                  login and register pictures (replace the .svg files with your own)
        ├── charts/                  Chart.js setup
        ├── styles/                  base, forms, layout, cards, data, modal, auth, landing, responsive, print
        ├── routes/                  route table and login guards
        ├── components/
        │   ├── common/              Field, Modal, Progress, Notice, Empty, PageHead, Loading, FormActions
        │   ├── charts/DonutChart.jsx
        │   └── layout/              AppLayout, Sidebar, Topbar, navItems
        └── features/                one folder per page (page file and small parts):
                                     landing, auth, dashboard, expenses, categories, budget,
                                     alerts, analytics, insights, savings, income, reports, profile
```

To change a page, open `frontend/src/features/<page>/`. To change an endpoint, open `backend/src/controllers/<feature>.php`.

## Getting Started

### Prerequisites

- XAMPP (PHP 8.0 or later recommended, and MySQL), with the `pdo_mysql` and `mbstring` extensions enabled
- Node.js 18, or 20 or later, and npm
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd spendwise
   ```
2. Start MySQL from the XAMPP Control Panel.
3. In phpMyAdmin, choose **Import** and select `database/schema.sql`.
4. Edit `backend/config/config.php` if your MySQL username or password differs.
5. Start the backend in one terminal:
   ```bash
   cd backend
   php -S localhost:8000 -t public public/index.php
   ```
6. Start the frontend in a second terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
7. Open http://localhost:5173

> **Windows tip:** if `php` is not recognised, add `C:\xampp\php` (or your XAMPP PHP folder) to your PATH.

## Security

- **JWT login (HS256):** The token is stored in an HttpOnly cookie, so JavaScript cannot read it. The secret is generated automatically in `backend/config/jwt_secret.key`. Never share or commit it.
- **Session handling:** Tokens last 2 hours and renew while you are active, with a 12-hour hard limit. Logout blacklists the token. Changing or resetting a password signs out all other devices.
- **CSRF protection:** Change requests to protected endpoints must carry the `X-CSRF-Token` issued at login or registration.
- **Brute-force protection:** 5 failed logins for one email from one IP, or 20 from one IP, within 15 minutes temporarily block login.
- **Data protection:** Passwords are hashed with `password_hash`, SQL uses prepared statements and queries are limited to the logged-in user. Security headers and a request size limit are applied, and errors are hidden from the browser.
- **Production:** Use HTTPS (the cookie then becomes `Secure` automatically) and set `APP_DEBUG` to `false`.


## Database

Only `database/schema.sql` is needed. Two small security tables (logout list and login attempts) are created automatically the first time the API runs, so an already imported database needs no changes.

## Author

Rashmini Udari