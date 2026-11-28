import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

const API = import.meta.env.VITE_API_URL;

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);

  // load genres for the dropdown
  useEffect(() => {
    fetch(`${API}/genres`)
      .then((res) => res.json())
      .then(setGenres)
      .catch(() => setGenres([]));
  }, []);

  // useCallback keeps the same function so SearchBar's effect doesn't re-run needlessly
  const handleSearch = useCallback((value) => setSearch(value), []);

  return (
    <main className="container">
      <h1>Library Catalog</h1>

      <div className="filters">
        <SearchBar onSearch={handleSearch} />
        <select value={genreId} onChange={(e) => setGenreId(e.target.value)}>
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <BookGrid genreId={genreId} search={search} />
    </main>
  );
}