import { useFetchData } from '../hooks/useFetchData';

const BOOKS_URL = 'https://jsonplaceholder.typicode.com/albums?_limit=12';

function BookList() {
  const books = useFetchData(BOOKS_URL);

  return (
    <section className="panel">
      <h2>Books (12)</h2>
      <ul className="item-list">
        {books.map((book) => (
          <li key={book.id} className="item-card">
            <strong>{book.title}</strong>
            <div>Shelf #{book.userId}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BookList;
