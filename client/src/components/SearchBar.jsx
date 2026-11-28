import { useState, useEffect } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 400);

    // cleanup: cancels the previous timer if the user types again
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by title or author..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}