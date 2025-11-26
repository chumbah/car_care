import React from "react";
import "./App.css";
import { Link } from "react-router-dom"; 

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h2>CarCare</h2>
        </div>

        <div className="footer-links">
          <Link to="#">Services</Link>
          <Link to="#">About Us</Link>
          <Link to="#">Contact</Link>
          <Link to="#">My Bookings</Link>
        </div>

        <div className="footer-social">
          <a href="#"><img src="/images/facebook1.png" alt="Facebook" /></a>
          <a href="#"><img src="/images/twitter.png" alt="Twitter" /></a>
          <a href="#"><img src="/images/instagram.png" alt="Instagram" /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 CarCare. All rights reserved.</p>
      </div>
    </footer>
  );
}
