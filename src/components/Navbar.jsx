import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO */}
        <div className="logo">Panto</div>

        {/* CENTER MENU */}
        <ul className="nav-links">
          <li><a href="#">Furniture ▾</a></li>
          <li><a href="#">Shop</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        {/* RIGHT CONTROLS */}
        <div className="right-controls">

          <div className="cart">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">0</span>
          </div>

          <button
            className="burger"
            onClick={() => setOpen(!open)}
            aria-label="Menu Toggle"
          >
            <span className="burger-lines" />
          </button>

        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${open ? "open" : ""}`}>
          <a href="#">Furniture</a>
          <a href="#">Shop</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
