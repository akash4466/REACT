import { useEffect, useState } from 'react';

function FeedbackList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
        if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to load feedback`);
        const data = await res.json();
        if (!ignore) setPosts(data);
      } catch (err) {
        if (!ignore) setError(err.message || 'Could not load feedback');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  return (
    <section className="section-card">
      <h2>Guest Feedback</h2>
      {loading && <p className="status-text">Loading feedback...</p>}
      {error && <p className="error-text">Error loading feedback: {error}</p>}
      {!loading && !error && (
        <div className="feedback-list">
          {posts.map((post) => (
            <article key={post.id} className="feedback-item">
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
export default FeedbackList;
