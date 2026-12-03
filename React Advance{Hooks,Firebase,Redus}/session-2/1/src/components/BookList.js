import { useEffect, useState } from 'react';

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/albums?_limit=12')
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <section className="panel">
      <h2>Books</h2>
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
