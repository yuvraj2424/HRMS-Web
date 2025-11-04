import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import LoginPage from '../pages/LoginPage';
import Settings from '../pages/Settings';

const DashboardPage = lazy(() => import('../pages/DashboardPage'));
const EmployeeManagement = lazy(() => import('../components/employee/EmployeeManagement'));
const AttendanceManagement = lazy(() => import('../components/AttendanceManagement'));
const SalaryProcessing = lazy(() => import('../components/SalaryProcessing'));
const SalarySlip = lazy(() => import('../components/SalarySlip'));
const ComplianceSettings = lazy(() => import('../components/ComplianceSettings'));

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/employees" replace />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'employees',
        element: <EmployeeManagement />,
      },
      {
        path: 'attendance',
        element: <AttendanceManagement />,
      },
      {
        path: 'salary',
        element: <SalaryProcessing />,
      },
      {
        path: 'slip',
        element: <SalarySlip />,
      },
      {
        path: 'settings',
        element: <Settings />,
      },
      {
        path: '*',
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
]);
