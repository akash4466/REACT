import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { NavLink } from 'react-router-dom';
import { auth } from '../firebase';

function getError(code) {
  if (code === 'auth/email-already-in-use') return 'An account with this email is already registered.';
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  return 'Could not create account.';
}

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (password.length < 6) return setError('Password must have at least 6 characters.');
    if (password !== confirmPassword) return setError('Passwords do not match.');
    if (!auth) return setError('Firebase is not configured in .env.local.');

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: fullName.trim() });
      setMessage(`Account created for ${fullName.trim()}`);
    } catch (err) {
      console.log(err.code);
      setError(getError(err.code));
    }
  };

  return (
    <section className="card">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field"><label>Full Name</label><input value={fullName} onChange={(e) => setFullName(e.target.value)} required /></div>
        <div className="form-field"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="form-field"><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        <div className="form-field"><label>Confirm Password</label><input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required /></div>
        {error && <p className="status-error">{error}</p>}
        {message && <p className="status-ok">{message}</p>}
        <button type="submit">Sign Up</button>
      </form>
      <p>Already registered? <NavLink to="/login">Login</NavLink></p>
    </section>
  );
}
