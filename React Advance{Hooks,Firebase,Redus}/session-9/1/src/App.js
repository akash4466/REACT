import { app } from './firebase';
export default function App() {
  return (
    <div className="app-container">
      <h1>IronPulse Gym</h1>
      <div className="card">
        <p>Firebase app initialized: <strong>{app ? app.options.projectId : 'Add .env.local config'}</strong></p>
      </div>
    </div>
  );
}
