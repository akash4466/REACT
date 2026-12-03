function ComplaintList({ complaints, loading, error }) {
  return (
    <section className="card">
      <h2>Complaints List</h2>
      {loading && <p>Loading complaints...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>Flat Number</th>
              <th>Category</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((item) => (
              <tr key={item.id}>
                <td>{item.flatNumber}</td>
                <td>{item.category}</td>
                <td>{item.status}</td>
                <td>
                  {item.createdAt?.toDate
                    ? item.createdAt.toDate().toLocaleDateString()
                    : 'Pending'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default ComplaintList;
