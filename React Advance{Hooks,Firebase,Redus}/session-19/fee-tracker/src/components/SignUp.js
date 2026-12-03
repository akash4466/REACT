import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { NavLink, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

function SignUp() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6 || password !== confirmPassword) {
      setError('Passwords must match and be at least 6 characters.');
      return;
    }
    if (!auth) {
      setError('Firebase is not configured yet.');
      return;
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: fullName.trim() });
      navigate('/fees');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="s19-name">Full Name</label>
          <input
            id="s19-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s19-email">Email</label>
          <input
            id="s19-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s19-pw">Password</label>
          <input
            id="s19-pw"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="s19-cpw">Confirm Password</label>
          <input
            id="s19-cpw"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="status-error">{error}</p>}
        <button type="submit">Create Account</button>
      </form>
      <p>
        Already registered? <NavLink to="/login">Login</NavLink>
      </p>
    </section>
  );
}

export default SignUp;
