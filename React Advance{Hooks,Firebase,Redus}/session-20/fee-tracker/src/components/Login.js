import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

function getLoginErrorMessage(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    default:
      return 'Login failed. Please check your credentials.';
  }
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!auth) {
      setError('Firebase is not configured yet. Fill in .env.local first.');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/fees');
    } catch (err) {
      setError(getLoginErrorMessage(err.code));
    }
  };

  return (
    <section className="card">
      <h2>Tuition Portal Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="ft-login-email">Email</label>
          <input
            id="ft-login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="ft-login-password">Password</label>
          <input
            id="ft-login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="status-error">{error}</p>}
        <button type="submit">Log In</button>
      </form>
      <p>
        Need an account? <NavLink to="/signup">Sign up</NavLink>
      </p>
    </section>
  );
}

export default Login;
