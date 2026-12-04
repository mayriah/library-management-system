import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { readingList, addBook, removeBook } = useReadingList();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [borrowMessage, setBorrowMessage] = useState("");
  const [borrowError, setBorrowError] = useState("");
  const [borrowing, setBorrowing] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(`${API}/books/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.status === 404 ? "This book could not be found." : "Unable to load this book.");
        return response.json();
      })
      .then(setBook)
      .catch((err) => { if (err.name !== "AbortError") setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  async function requestBorrow() {
    if (!localStorage.getItem("token")) {
      navigate("/login", { state: { from: { pathname: `/books/${id}` } } });
      return;
    }
    setBorrowing(true);
    setBorrowError("");
    setBorrowMessage("");
    try {
      const response = await fetch(`${API}/borrow-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify({ bookId: Number(id) }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Could not submit your borrow request.");
      setBorrowMessage("Your borrow request has been submitted.");
    } catch (err) {
      setBorrowError(err.message);
    } finally {
      setBorrowing(false);
    }
  }

  if (loading) return <div className="state-panel">Loading book details…</div>;
  if (error) return <section className="detail-page"><Link to="/">← Back to catalog</Link><div className="state-panel" role="alert">{error}</div></section>;
  if (!book) return null;

  const isSaved = readingList.some((savedBook) => savedBook.id === book.id);
  return (
    <section className="detail-page">
      <Link to="/">← Back to catalog</Link>
      <div className="detail-layout">
        <div className="detail-cover">{book.coverImage ? <img src={book.coverImage} alt={`Cover of ${book.title}`} /> : <div className="cover-placeholder"><strong>{book.title}</strong><small>{book.author}</small></div>}</div>
        <div>
          <p className="eyebrow">{book.genre?.name || "LIBRARY COLLECTION"}</p>
          <h1>{book.title}</h1>
          <p>by {book.author}</p>
          <h2>About this book</h2>
          <p>{book.description || "No description available."}</p>
          <dl><dt>ISBN</dt><dd>{book.isbn || "Not provided"}</dd><dt>Total copies</dt><dd>{book.totalCopies ?? "—"}</dd><dt>Available copies</dt><dd>{book.availableCopies ?? "—"}</dd></dl>
          <div className="detail-actions">
            <button className="primary-button" type="button" onClick={requestBorrow} disabled={borrowing || book.availableCopies < 1}>{borrowing ? "Submitting…" : "Request to borrow"}</button>
            <button className="secondary-button" type="button" onClick={() => isSaved ? removeBook(book.id) : addBook(book)}>{isSaved ? "Remove from reading list" : "Add to reading list"}</button>
          </div>
          {borrowMessage && <p className="form-success" role="status">{borrowMessage}</p>}
          {borrowError && <p className="form-error" role="alert">{borrowError}</p>}
        </div>
      </div>
    </section>
  );
}
