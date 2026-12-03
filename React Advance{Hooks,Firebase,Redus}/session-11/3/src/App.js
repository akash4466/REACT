import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import SignUp from './components/SignUp';
import Login from './components/Login';
import MemberDashboard from './components/MemberDashboard';

function ProtectedDashboard() {
  const { user, loading } = useAuth();
  if (loading) return <p className="card">Checking session...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <MemberDashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedDashboard />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
