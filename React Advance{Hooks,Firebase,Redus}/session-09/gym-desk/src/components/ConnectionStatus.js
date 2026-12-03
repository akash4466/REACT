import { app, auth, db, getMissingConfig } from '../firebase';

function ConnectionStatus() {
  const missing = getMissingConfig();

  if (missing.length > 0) {
    return (
      <section className="card">
        <h2>Connection Status</h2>
        <p className="status-error">
          Missing config variables: {missing.join(', ')}
        </p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Connection Status</h2>
      <p>
        Project ID: <strong>{app?.options?.projectId}</strong>
      </p>
      {auth && <p className="status-ok">Auth ready</p>}
      {db && <p className="status-ok">Database ready</p>}
    </section>
  );
}

export default ConnectionStatus;
