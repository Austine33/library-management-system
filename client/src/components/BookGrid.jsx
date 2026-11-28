import { useState, useEffect } from 'react';
import BookCard from './BookCard';

const API = import.meta.env.VITE_API_URL;

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; // ignore outdated responses

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);

        const res = await fetch(`${API}/books?${params.toString()}`);
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();

        if (!cancelled) setBooks(json.data);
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
  }, [genreId, search]);

  if (loading) return <p className="status">Loading books...</p>;
  if (error) return <p className="status error">Something went wrong: {error}</p>;
  if (books.length === 0) return <p className="status">No books found.</p>;

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}