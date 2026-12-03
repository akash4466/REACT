import { useAuth } from '../context/AuthContext';
export default function MemberDashboard() {
  const { user } = useAuth();
  return (
    <section className="card">
      <h2>Member Dashboard</h2>
      <p>Welcome to IronPulse Gym, <strong>{user?.displayName || user?.email}</strong>!</p>
    </section>
  );
}
