import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  return (
    <main className="container">
      <h1>My reading list</h1>
      {readingList.length === 0 ? (
        <p className="status">Your list is empty. <Link to="/">Browse the catalog</Link></p>
      ) : (
        <>
          <ul className="list">
            {readingList.map((book) => (
              <li key={book.id}>
                <span><Link to={`/books/${book.id}`}>{book.title}</Link> by {book.author}</span>
                <button onClick={() => dispatch({ type: 'REMOVE_BOOK', payload: book.id })}>Remove</button>
              </li>
            ))}
          </ul>
          <button onClick={() => dispatch({ type: 'CLEAR_LIST' })}>Clear list</button>
        </>
      )}
    </main>
  );
}