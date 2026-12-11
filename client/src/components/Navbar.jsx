import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    closeMenu();
  };

  return (
    <nav className="custom-navbar">
      <div className="container">

        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          ✈️ AI Trip Planner
        </Link>

        <div
          className={`nav-links ${
            menuOpen ? "menu-open" : ""
          }`}
        >

          <Link
            to="/"
            className="nav-link"
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="/explore"
            className="nav-link"
            onClick={closeMenu}
          >
            Explore
          </Link>

          <Link
            to="/my-trips"
            className="nav-link"
            onClick={closeMenu}
          >
            My Trips
          </Link>

          <Link
            to="/admin/login"
            className="nav-link admin-nav-link"
            onClick={closeMenu}
          >
            🛡️ Admin
          </Link>

          {user ? (
            <div className="user-profile">

              <div className="user-avatar">
                👤
              </div>

              <div className="user-info">
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </div>

              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="nav-link"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="nav-link signup-btn"
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </>
          )}

        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;