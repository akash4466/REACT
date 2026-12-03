import { useFetchData } from '../hooks/useFetchData';

function BookList() {
  const { data: books, loading, error } = useFetchData('https://jsonplaceholder.typicode.com/albums?_limit=12');
  return (
    <section className="panel">
      <h2>Books</h2>
      {loading && <p>Loading...</p>}
      {!loading && error && <p className="error-text">Could not load data</p>}
      {!loading && !error && (
        <ul className="item-list">
          {books.map((book) => (
            <li key={book.id} className="item-card"><strong>{book.title}</strong><div>Shelf #{book.userId}</div></li>
          ))}
        </ul>
      )}
    </section>
  );
}
export default BookList;
