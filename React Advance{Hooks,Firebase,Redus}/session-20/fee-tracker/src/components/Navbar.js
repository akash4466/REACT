import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <strong>BrightPath Tuition — Fee Tracker</strong>
      <div className="navbar-links">
        {user ? (
          <>
            <span>Hello, {user.displayName || user.email}</span>
            <NavLink to="/fees">Fees</NavLink>
            <button type="button" className="secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">SignUp</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
