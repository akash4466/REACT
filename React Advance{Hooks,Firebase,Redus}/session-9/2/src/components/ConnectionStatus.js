import { app, auth, db } from '../firebase';
export default function ConnectionStatus() {
  return (
    <section className="card">
      <h2>Connection Status</h2>
      <p>Project ID: <strong>{app?.options?.projectId || 'Not configured'}</strong></p>
      {auth && <p className="status-ok">Auth ready</p>}
      {db && <p className="status-ok">Database ready</p>}
    </section>
  );
}
