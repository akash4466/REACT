import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import SignUp from './components/SignUp';
import Login from './components/Login';

function App() {
  return (
    <div className="app-container">
      <h1>IronPulse Gym</h1>
      <nav className="nav-links">
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/signup">SignUp</NavLink>
      </nav>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;
