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
    default:
      return 'Login failed. Please try again.';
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
      setError('Firebase is not configured yet.');
      return;
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setMessage(`Welcome back, ${cred.user.displayName || cred.user.email}`);
    } catch (err) {
      console.log(err.code);
      setError(getLoginErrorMessage(err.code));
    }
  };

  return (
    <section className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="s10-login-email">Email</label>
          <input
            id="s10-login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s10-login-pw">Password</label>
          <input
            id="s10-login-pw"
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
        New member? <NavLink to="/signup">Sign Up</NavLink>
      </p>
    </section>
  );
}

export default Login;
