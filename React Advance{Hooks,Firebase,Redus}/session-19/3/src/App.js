import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { loadFees } from './store/feeActions';
import Navbar from './components/Navbar';
import SignUp from './components/SignUp';
import Login from './components/Login';

function FeesPage() {
  const dispatch = useDispatch();
  const { user, loading } = useAuth();
  const items = useSelector((s) => s.items);
  useEffect(() => { if (user?.uid) dispatch(loadFees(user.uid)); }, [dispatch, user?.uid]);
  if (loading) return <p className="card">Checking session...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <section className="card"><h2>Fees</h2><p>Records: {items.length}</p></section>;
}

export default function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/fees" element={<FeesPage />} />
          <Route path="*" element={<Navigate to="/fees" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
