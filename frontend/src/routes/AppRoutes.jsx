import { Navigate, Route, Routes } from 'react-router-dom';
import { GuestOnly, Protected } from './RouteGuards';
import AppLayout from '@/components/layout/AppLayout';

import LandingPage from '@/features/landing/LandingPage';
import LoginPage from '@/features/auth/LoginPage';
import RegisterPage from '@/features/auth/RegisterPage';
import ForgotPage from '@/features/auth/ForgotPage';
import ResetPage from '@/features/auth/ResetPage';
import DashboardPage from '@/features/dashboard/DashboardPage';
import AddExpensePage from '@/features/expenses/AddExpensePage';
import ExpenseHistoryPage from '@/features/expenses/ExpenseHistoryPage';
import IncomePage from '@/features/income/IncomePage';
import CategoriesPage from '@/features/categories/CategoriesPage';
import BudgetPage from '@/features/budget/BudgetPage';
import BudgetMonitoringPage from '@/features/alerts/BudgetMonitoringPage';
import AnalyticsPage from '@/features/analytics/AnalyticsPage';
import InsightsPage from '@/features/insights/InsightsPage';
import SavingsPage from '@/features/savings/SavingsPage';
import SavingsHistoryPage from '@/features/savings/SavingsHistoryPage';
import ReportsPage from '@/features/reports/ReportsPage';
import ProfilePage from '@/features/profile/ProfilePage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<GuestOnly><LoginPage /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><RegisterPage /></GuestOnly>} />
      <Route path="/forgot" element={<ForgotPage />} />
      <Route path="/reset" element={<ResetPage />} />

      {/* logged-in app */}
      <Route element={<Protected><AppLayout /></Protected>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/expenses" element={<ExpenseHistoryPage />} />
        <Route path="/expenses/new" element={<AddExpensePage />} />
        <Route path="/income" element={<IncomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/budget" element={<BudgetPage />} />
        <Route path="/alerts" element={<BudgetMonitoringPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/savings" element={<SavingsPage />} />
        <Route path="/savings/history" element={<SavingsHistoryPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
