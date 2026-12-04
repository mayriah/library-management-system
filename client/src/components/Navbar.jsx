import { Link, useNavigate } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav className="main-nav" aria-label="Main navigation">
      <Link to="/">Catalog</Link>
      <Link to="/reading-list">My reading list <strong className="nav-count">{readingList.length}</strong></Link>
      <span className="nav-spacer" />
      <Link to="/booking">Book a space</Link>
      {isLoggedIn ? <button className="nav-button" type="button" onClick={handleLogout}>Log out</button> : <><Link to="/login">Log in</Link><Link to="/register">Register</Link></>}
    </nav>
  );
}
