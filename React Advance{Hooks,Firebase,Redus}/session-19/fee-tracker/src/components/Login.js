import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!auth) {
      setError('Firebase is not configured yet.');
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/fees');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="s19-login-email">Email</label>
          <input
            id="s19-login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s19-login-pw">Password</label>
          <input
            id="s19-login-pw"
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
        Need an account? <NavLink to="/signup">Sign Up</NavLink>
      </p>
    </section>
  );
}

export default Login;
