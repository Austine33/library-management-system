import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  useLocation(); // re-render after each navigation so login state stays fresh
  const token = localStorage.getItem('token');

  function handleLogout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">Library</Link>
      <div className="nav-links">
        <Link to="/">Catalog</Link>
        <Link to="/reading-list">Reading list ({readingList.length})</Link>
        <Link to="/book-space">Book a space</Link>
        {token ? (
          <button onClick={handleLogout}>Log out</button>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}