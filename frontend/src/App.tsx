import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useAuthStore, useThemeStore } from './store';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import ProblemsPage from './pages/problems/ProblemsPage';
import ProblemDetailPage from './pages/problems/ProblemDetailPage';
import ProfilePage from './pages/profile/ProfilePage';
import WorkspacePage from './pages/workspace/WorkspacePage';
import LeaderboardPage from './pages/LeaderboardPage';
import HackathonsPage from './pages/hackathons/HackathonsPage';
import HackathonDetailPage from './pages/hackathons/HackathonDetailPage';
import OrgDashboardPage from './pages/org/OrgDashboardPage';
import OrgNewProblemPage from './pages/org/OrgNewProblemPage';
import AdminPage from './pages/admin/AdminPage';
import InterviewPrepPage from './pages/extras/InterviewPrepPage';
import ResumeBuilderPage from './pages/extras/ResumeBuilderPage';
import SkillGapPage from './pages/extras/SkillGapPage';
import ExplorePage from './pages/explore/ExplorePage';
import MyTeamsPage from './pages/teams/MyTeamsPage';

// Components
import NexaBot from './components/NexaBot';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60000 } } });

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

export default function App() {
  const isDark = useThemeStore((s) => s.isDark);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className={isDark ? 'dark' : ''}>
          <Toaster position="top-right" toastOptions={{ className: 'text-sm font-medium', duration: 4000 }} />
          <Routes>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/problems" element={<ProblemsPage />} />
            <Route path="/problems/:id" element={<ProblemDetailPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/hackathons" element={<ProtectedRoute><HackathonsPage /></ProtectedRoute>} />
            <Route path="/hackathons/:id" element={<ProtectedRoute><HackathonDetailPage /></ProtectedRoute>} />

            {/* Student */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/profile/:id" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/my-teams" element={<ProtectedRoute><MyTeamsPage /></ProtectedRoute>} />
            <Route path="/explore" element={<ProtectedRoute><ExplorePage /></ProtectedRoute>} />
            <Route path="/workspace/:teamId" element={<ProtectedRoute><WorkspacePage /></ProtectedRoute>} />
            <Route path="/interview-prep" element={<ProtectedRoute><InterviewPrepPage /></ProtectedRoute>} />
            <Route path="/resume-builder" element={<ProtectedRoute><ResumeBuilderPage /></ProtectedRoute>} />
            <Route path="/skill-gap/:problemId" element={<ProtectedRoute><SkillGapPage /></ProtectedRoute>} />

            {/* Org */}
            <Route path="/org/dashboard" element={<ProtectedRoute roles={['org','admin']}><OrgDashboardPage /></ProtectedRoute>} />
            <Route path="/org/problems/new" element={<ProtectedRoute roles={['org','admin']}><OrgNewProblemPage /></ProtectedRoute>} />

            {/* Admin */}
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminPage /></ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Floating NexaBot */}
          <NexaBot />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
