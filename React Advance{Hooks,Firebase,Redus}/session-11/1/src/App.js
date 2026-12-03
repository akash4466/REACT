import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import SignUp from './components/SignUp';
import Login from './components/Login';

function AuthBanner() {
  const { user, loading } = useAuth();
  if (loading) return <p className="card">Checking session...</p>;
  return <p className="card">Current user: {user ? user.displayName || user.email : 'Not signed in'}</p>;
}

export default function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <nav className="navbar">
          <strong>IronPulse Gym</strong>
          <div className="navbar-links"><NavLink to="/login">Login</NavLink><NavLink to="/signup">SignUp</NavLink></div>
        </nav>
        <AuthBanner />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
