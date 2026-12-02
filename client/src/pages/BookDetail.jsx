import { useReadingList } from '../context/ReadingListContext';

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const { readingList, dispatch } = useReadingList();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API}/books/${id}`);
        if (res.status === 404) throw new Error('Book not found');
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();
        if (!cancelled) setBook(json);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <main className="container">
      <Link to="/">← Back to catalog</Link>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      {book && (
        <article className="book-detail">
          <h1>{book.title}</h1>
          <p className="author">by {book.author}</p>
          <ul>
            <li><strong>ISBN:</strong> {book.isbn}</li>
            <li><strong>Genre:</strong> {book.genre?.name ?? 'Uncategorized'}</li>
            <li><strong>Total copies:</strong> {book.totalCopies}</li>
          </ul>
          {readingList.some((b) => b.id === book.id) ? (
  <button onClick={() => dispatch({ type: 'REMOVE_BOOK', payload: book.id })}>
    Remove from reading list
  </button>
) : (
  <button
    onClick={() =>
      dispatch({
        type: 'ADD_BOOK',
        payload: { id: book.id, title: book.title, author: book.author },
      })
    }
  >
    Add to reading list
  </button>
)}
        </article>
      )}
    </main>
  );
}