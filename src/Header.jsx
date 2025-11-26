import { useState } from "react";
import "./App.css";
import { Link } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="main-header">
      <div className="logo">CarWashPro</div>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        
        <Link to="/home">Services</Link>
        <Link to= "/about">About Us</Link>
        <Link to="/contacts">Contact</Link>
        <Link to="/bookings">My Bookings</Link>
      </nav>

      <div className="user-icon">
        <img src="/images/user.png" alt="user" />
      </div>

      {/* Mobile menu toggle */}
      <div
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
    </header>
  );
}
