import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();
  const isSaved = readingList.some((savedBook) => savedBook.id === book.id);

  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`}>
        <div className="book-cover">
          {book.coverImage ? <img src={book.coverImage} alt={`Cover of ${book.title}`} /> : <div className="cover-placeholder"><strong>{book.title}</strong><small>{book.author}</small></div>}
        </div>
        <div className="book-meta">
          <span>{book.genre?.name || "Library collection"}</span>
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <small>View book ↗</small>
        </div>
      </Link>
      <button className="reading-toggle" type="button" onClick={() => isSaved ? removeBook(book.id) : addBook(book)} aria-pressed={isSaved}>
        {isSaved ? "✓ In reading list" : "+ Add to reading list"}
      </button>
    </article>
  );
}
