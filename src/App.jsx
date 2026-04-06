import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Login           from './pages/Login';
import Home            from './pages/Home';
import LiveTracking    from './pages/LiveTracking';
import BusDetails      from './pages/BusDetails';
import BusOccupancy    from './pages/BusOccupancy';
import Alerts          from './pages/Alerts';
import RoutePlanner    from './pages/RoutePlanner';
import AIRecommendation from './pages/AIRecommendation';
import Profile         from './pages/Profile';
import Settings        from './pages/Settings';
import AdminDashboard  from './pages/AdminDashboard';

function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/home" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/"             element={<Login />} />

      {/* Commuter routes */}
      <Route path="/home"         element={<ProtectedRoute><Home /></ProtectedRoute>} />
      <Route path="/tracking"     element={<ProtectedRoute><LiveTracking /></ProtectedRoute>} />
      <Route path="/bus-details"  element={<ProtectedRoute><BusDetails /></ProtectedRoute>} />
      <Route path="/occupancy"    element={<ProtectedRoute><BusOccupancy /></ProtectedRoute>} />
      <Route path="/alerts"       element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
      <Route path="/route-planner" element={<ProtectedRoute><RoutePlanner /></ProtectedRoute>} />
      <Route path="/ai-routes"    element={<ProtectedRoute><AIRecommendation /></ProtectedRoute>} />
      <Route path="/profile"      element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/settings"     element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      {/* Admin route */}
      <Route path="/admin"        element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*"             element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
