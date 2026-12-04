import { Link, Route, Routes } from "react-router-dom";
import { ReadingListProvider } from "./context/ReadingListContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import BookDetail from "./pages/BookDetail";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SpaceBookingPage from "./pages/SpaceBookingPage";
import ReadingListPage from "./pages/ReadingListPage";

export default function App() {
  return (
    <ReadingListProvider>
      <div className="app-shell">
        <header className="site-header">
          <Link className="brand" to="/">THE READING ROOM</Link>
          <span>Find your next chapter.</span>
        </header>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/booking" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
            <Route path="*" element={<p className="message">Page not found.</p>} />
          </Routes>
        </main>
        <footer className="site-footer">A little more knowledge, every day.</footer>
      </div>
    </ReadingListProvider>
  );
}
