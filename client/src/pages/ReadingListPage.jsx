import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();
  return (
    <section className="catalog-section reading-page">
      <div className="section-heading"><h1>Your reading list</h1><span>{readingList.length} saved {readingList.length === 1 ? "book" : "books"}</span></div>
      {readingList.length === 0 ? <div className="state-panel"><h3>Your list is waiting for a story</h3><p>Save books from the catalog and they will appear here.</p><Link to="/">Explore the catalog</Link></div> : <>
        <div className="reading-list-items">
          {readingList.map((book) => <article className="reading-list-item" key={book.id}>
            <div><strong>{book.title}</strong><p>{book.author}</p></div>
            <div className="reading-actions"><Link to={`/books/${book.id}`}>View details</Link><button type="button" className="text-button" onClick={() => removeBook(book.id)}>Remove</button></div>
          </article>)}
        </div>
        <button type="button" className="text-button clear-list" onClick={clearList}>Clear reading list</button>
      </>}
    </section>
  );
}
