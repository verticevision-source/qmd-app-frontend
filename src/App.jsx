import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AppLayout from './components/Layout/AppLayout';
import AdminLayout from './components/Layout/AdminLayout';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// App pages
import Home from './pages/app/Home';
import Bible from './pages/app/Bible';
import Prayer from './pages/app/Prayer';
import Leadership from './pages/app/Leadership';
import Church from './pages/app/Church';
import Sermons from './pages/app/Sermons';
import Profile from './pages/app/Profile';
import EventDetail from './pages/app/EventDetail';
import SermonDetail from './pages/app/SermonDetail';
import Devotionals from './pages/app/Devotionals';
import DevotionalDetail from './pages/app/DevotionalDetail';
import ConversationDetail from './pages/app/ConversationDetail';
import NewPrayer from './pages/app/NewPrayer';
import Testimonies from './pages/app/Testimonies';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import AdminMembers from './pages/admin/Members';
import AdminDailyVerse from './pages/admin/DailyVerse';
import AdminPastoral from './pages/admin/Pastoral';
import AdminDevotionals from './pages/admin/Devotionals';
import AdminEvents from './pages/admin/Events';
import AdminAnnouncements from './pages/admin/Announcements';
import AdminPrayers from './pages/admin/Prayers';
import AdminTestimonies from './pages/admin/Testimonies';
import AdminCounseling from './pages/admin/Counseling';
import AdminSermons from './pages/admin/Sermons';
import AdminUsers from './pages/admin/Users';
import AdminSettings from './pages/admin/Settings';

import LoadingScreen from './components/UI/LoadingScreen';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading, isAdmin, isLeader } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/auth/login" replace />;
  if (adminOnly && !isLeader) return <Navigate to="/" replace />;
  return children;
};

const AdminRoute = ({ children }) => {
  const { user, loading, isLeader } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/admin/login" replace />;
  if (!isLeader) return <Navigate to="/" replace />;
  return children;
};

const AppRoutes = () => {
  const { loading } = useAuth();
  if (loading) return <LoadingScreen />;

  return (
    <Routes>
      {/* Auth */}
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/forgot-password" element={<ForgotPassword />} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="members" element={<AdminMembers />} />
        <Route path="daily-verse" element={<AdminDailyVerse />} />
        <Route path="pastoral" element={<AdminPastoral />} />
        <Route path="devotionals" element={<AdminDevotionals />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="announcements" element={<AdminAnnouncements />} />
        <Route path="prayers" element={<AdminPrayers />} />
        <Route path="testimonies" element={<AdminTestimonies />} />
        <Route path="counseling" element={<AdminCounseling />} />
        <Route path="sermons" element={<AdminSermons />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* App */}
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<Home />} />
        <Route path="bible" element={<Bible />} />
        <Route path="devotionals" element={<Devotionals />} />
        <Route path="devotionals/:id" element={<DevotionalDetail />} />
        <Route path="prayer" element={<Prayer />} />
        <Route path="prayer/new" element={<NewPrayer />} />
        <Route path="prayer/testimonies" element={<Testimonies />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="leadership/:id" element={<ConversationDetail />} />
        <Route path="church" element={<Church />} />
        <Route path="church/events/:id" element={<EventDetail />} />
        <Route path="sermons" element={<Sermons />} />
        <Route path="sermons/:id" element={<SermonDetail />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
