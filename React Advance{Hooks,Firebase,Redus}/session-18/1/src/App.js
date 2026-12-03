import { collectionName, envLabel } from './config';
export default function App() {
  return (
    <div className="app-container">
      <div className="env-banner">{envLabel}</div>
      <div className="card"><h1>Parking Desk Config</h1><p>Collection: <strong>{collectionName}</strong></p></div>
    </div>
  );
}
