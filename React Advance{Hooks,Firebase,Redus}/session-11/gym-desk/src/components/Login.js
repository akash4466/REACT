import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { NavLink } from 'react-router-dom';
import { auth } from '../firebase';

function getLoginErrorMessage(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please wait and try again.';
    default:
      return 'Login failed. Please check your credentials.';
  }
}

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!auth) {
      setError('Firebase is not configured yet. Fill in .env.local first.');
      return;
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const name = cred.user.displayName || cred.user.email;
      setMessage(`Welcome back, ${name}`);
    } catch (err) {
      console.log(err.code);
      setError(getLoginErrorMessage(err.code));
    }
  };

  return (
    <section className="card">
      <h2>Member Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="status-error">{error}</p>}
        {message && <p className="status-ok">{message}</p>}
        <button type="submit">Log In</button>
      </form>
      <p>
        Need an account? <NavLink to="/signup">Create one here</NavLink>
      </p>
    </section>
  );
}

export default Login;
