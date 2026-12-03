import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ConnectionStatus from './components/ConnectionStatus';
import SignUp from './components/SignUp';
import Login from './components/Login';
import MemberDashboard from './components/MemberDashboard';

function ProtectedDashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="card">Checking session...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <MemberDashboard />;
}

function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <h1>IronPulse Gym</h1>
        <Navbar />
        <ConnectionStatus />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedDashboard />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
