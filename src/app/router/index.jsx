import { createBrowserRouter, Navigate } from 'react-router-dom';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import HomePage from '@/pages/HomePage';
import AdminDashboardPage from '@/features/admin/pages/AdminDashboardPage';
import AdminLayout from '@/layouts/AdminLayout';
import LevelsPage from '@/features/admin/levels/pages/LevelsPage';
import TopicsPage from '@/pages/admin/topics/TopicsPage';
import VocabularyPage from '@/pages/admin/vocabulary/VocabularyPage';
import TestsPage from '@/pages/admin/tests/TestsPage';
import QuestionsPage from '@/pages/admin/questions/QuestionsPage';
import StudentsPage from '@/pages/admin/users/StudentsPage';
import LearningProgressPage from '@/pages/admin/users/LearningProgressPage';
import ExamResultsPage from '@/pages/admin/users/ExamResultsPage';
import ProtectedRoute from '@/routes/ProtectedRoute';
import LearnerLayout from '@/layouts/LearnerLayout';
import LearnerHomePage from '@/pages/learner/LearnerHomePage';
import LearnerProtectedRoute from '@/routes/LearnerProtectedRoute';

// This is where you configure application routes
const router = createBrowserRouter([
    {
        path: '/',
        element: <HomePage />,
    },
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/admin',
        element: <Navigate to="/admin/dashboard" replace />,
    },
    {
        path: '/register',
        element: <RegisterPage />,
    },
    {
        path: '/admin/dashboard',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <AdminDashboardPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/levels',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <LevelsPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/topics',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <TopicsPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/vocabulary',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <VocabularyPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/tests',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <TestsPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/questions',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <QuestionsPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/students',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <StudentsPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/progress',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <LearningProgressPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/admin/exam-results',
        element: (
            <ProtectedRoute>
                <AdminLayout>
                    <ExamResultsPage />
                </AdminLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: '/learner/home',
        element: (
            <LearnerProtectedRoute>
                <LearnerLayout>
                    <LearnerHomePage />
                </LearnerLayout>
            </LearnerProtectedRoute>
        ),
    },
    {
        path: '/learner/topics',
        element: (
            <LearnerProtectedRoute>
                <LearnerLayout>
                    <div style={{ padding: '20px' }}>Topics Page (Mock)</div>
                </LearnerLayout>
            </LearnerProtectedRoute>
        ),
    },
    {
        path: '/learner/vocabulary',
        element: (
            <LearnerProtectedRoute>
                <LearnerLayout>
                    <div style={{ padding: '20px' }}>Vocabulary Page (Mock)</div>
                </LearnerLayout>
            </LearnerProtectedRoute>
        ),
    },
    {
        path: '/learner/tests',
        element: (
            <LearnerProtectedRoute>
                <LearnerLayout>
                    <div style={{ padding: '20px' }}>Tests Page (Mock)</div>
                </LearnerLayout>
            </LearnerProtectedRoute>
        ),
    },
    {
        path: '*',
        element: <Navigate to="/login" replace />,
    }
], {
    future: {
        v7_relativeSplatPath: true,
        v7_fetcherPersist: true,
        v7_normalizeFormMethod: true,
        v7_partialHydration: true,
        v7_skipActionErrorRevalidation: true,
    }
});

export default router;
