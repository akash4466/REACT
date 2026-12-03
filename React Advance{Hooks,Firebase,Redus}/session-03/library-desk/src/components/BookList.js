import { useState } from 'react';
import { useFetchData } from '../hooks/useFetchData';
import Spinner from './Spinner';

function BookList() {
  const [shelf, setShelf] = useState('1');
  const url = `https://jsonplaceholder.typicode.com/albums?userId=${shelf}`;
  const { data: books, loading, error, lastUpdated } = useFetchData(url);

  return (
    <section className="panel">
      <h2>Books</h2>
      <div className="controls">
        <label htmlFor="shelf-select">Shelf:</label>
        <select
          id="shelf-select"
          value={shelf}
          onChange={(e) => setShelf(e.target.value)}
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <option key={num} value={String(num)}>
              Shelf {num}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="loading-row">
          <Spinner />
          <span>Loading...</span>
        </div>
      )}
      {!loading && error && <p className="error-text">Could not load data</p>}
      {!loading && !error && (
        <ul className="item-list">
          {books.map((book) => (
            <li key={book.id} className="item-card">
              <strong>{book.title}</strong>
              <div>Shelf #{book.userId}</div>
            </li>
          ))}
        </ul>
      )}

      {lastUpdated && <p className="updated-text">Updated at {lastUpdated}</p>}
    </section>
  );
}

export default BookList;
