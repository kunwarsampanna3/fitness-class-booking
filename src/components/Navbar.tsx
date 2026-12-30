import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useNoticeStore } from "../stores/noticeStore";
import Button from "./Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const showNotice = useNoticeStore((state) => state.showNotice);
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  function handleLogout() {
    closeMenu();
    logout();
    showNotice("You are logged out");
    void navigate("/login", { replace: true });
  }

  return (
    <nav className="navbar navbar-expand-md" aria-label="Main">
      <div className="container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          Repset
        </Link>
        <button
          type="button"
          className="navbar-toggler"
          aria-controls="main-menu"
          aria-expanded={isOpen}
          aria-label="Menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div id="main-menu" className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <div className="navbar-nav ms-auto align-items-md-center gap-md-2">
            <NavLink to="/" end className="nav-link" onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/classes" className="nav-link" onClick={closeMenu}>
              Classes
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/bookings" className="nav-link" onClick={closeMenu}>
                  My bookings
                </NavLink>
                <NavLink to="/manage" className="nav-link" onClick={closeMenu}>
                  Manage
                </NavLink>
                <Button variant="outline-secondary" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <NavLink to="/login" className="nav-link" onClick={closeMenu}>
                Log in
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
