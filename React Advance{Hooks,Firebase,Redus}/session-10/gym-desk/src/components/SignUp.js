import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { NavLink } from 'react-router-dom';
import { auth } from '../firebase';

function getSignUpErrorMessage(code) {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email is already registered.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    default:
      return 'Could not create account. Please try again.';
  }
}

function SignUp() {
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

    if (password.length < 6) {
      setError('Password must have at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!auth) {
      setError('Firebase is not configured yet.');
      return;
    }

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: fullName.trim() });
      setMessage(`Account created for ${fullName.trim()}`);
    } catch (err) {
      console.log(err.code);
      setError(getSignUpErrorMessage(err.code));
    }
  };

  return (
    <section className="card">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="s10-name">Full Name</label>
          <input
            id="s10-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s10-email">Email</label>
          <input
            id="s10-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s10-pw">Password</label>
          <input
            id="s10-pw"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s10-cpw">Confirm Password</label>
          <input
            id="s10-cpw"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="status-error">{error}</p>}
        {message && <p className="status-ok">{message}</p>}
        <button type="submit">Create Account</button>
      </form>
      <p>
        Already have an account? <NavLink to="/login">Login</NavLink>
      </p>
    </section>
  );
}

export default SignUp;
