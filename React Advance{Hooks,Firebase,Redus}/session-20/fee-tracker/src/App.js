import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import SignUp from './components/SignUp';
import Login from './components/Login';
import FeeForm from './components/FeeForm';
import FeeTable from './components/FeeTable';

function ProtectedFeesPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="card">Checking session...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div>
      <FeeForm />
      <FeeTable />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/fees" element={<ProtectedFeesPage />} />
          <Route path="*" element={<Navigate to="/fees" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
