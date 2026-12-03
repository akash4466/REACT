import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!auth) return setError('Firebase is not configured in .env.local.');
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
        <div className="form-field"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="form-field"><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        {error && <p className="status-error">{error}</p>}
        <button type="submit">Log In</button>
      </form>
      <p>Need an account? <NavLink to="/signup">Sign Up</NavLink></p>
    </section>
  );
}
