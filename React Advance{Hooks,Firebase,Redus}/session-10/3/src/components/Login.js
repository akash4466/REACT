import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { NavLink } from 'react-router-dom';
import { auth } from '../firebase';

function getError(code) {
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email or password.';
  }
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  return 'Could not sign in.';
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (!auth) return setError('Firebase is not configured in .env.local.');

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setMessage(`Welcome back, ${cred.user.displayName || cred.user.email}`);
    } catch (err) {
      console.log(err.code);
      setError(getError(err.code));
    }
  };

  return (
    <section className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="form-field"><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        {error && <p className="status-error">{error}</p>}
        {message && <p className="status-ok">{message}</p>}
        <button type="submit">Log In</button>
      </form>
      <p>New here? <NavLink to="/signup">SignUp</NavLink></p>
    </section>
  );
}
