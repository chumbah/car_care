import React from "react";
import "./App.css"; 


export default function About() {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About CarCare Detailing</h1>
          <p>Your trusted partner in professional car care and premium detailing services.</p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-section">
        <h2>Who We Are</h2>
        <p>
          CarCare Detailing is a leading car wash and auto detailing service 
          dedicated to restoring the beauty, shine, and freshness of your vehicle. 
          From daily drivers to luxury automobiles, we provide tailored cleaning 
          solutions that maintain value and elevate appearance.
        </p>
      </section>

      {/* What We Offer */}
      <section className="about-section">
        <h2>What We Offer</h2>
        <ul className="about-list">
          <li>✔ Professional Exterior Washing</li>
          <li>✔ Full Interior Cleaning & Detailing</li>
          <li>✔ Engine Bay Cleaning</li>
          <li>✔ Paint Protection & Waxing</li>
          <li>✔ Vacuuming, Shampooing & Odor Removal</li>
          <li>✔ Headlight Restoration</li>
          <li>✔ Tire & Wheel Polishing</li>
        </ul>
      </section>

      {/* Why Choose Us */}
      <section className="about-section">
        <h2>Why Choose Us</h2>
        <div className="about-grid">
          <div className="about-card">
            <h3>Experienced Team</h3>
            <p>
              Our detailers are trained professionals with years of experience in automotive care.
            </p>
          </div>
          <div className="about-card">
            <h3>Premium Products</h3>
            <p>
              We use high-quality cleaning products that are safe, effective, and environmentally friendly.
            </p>
          </div>
          <div className="about-card">
            <h3>Modern Equipment</h3>
            <p>
              Our facility is equipped with advanced tools to ensure deep and safe cleaning.
            </p>
          </div>
          <div className="about-card">
            <h3>Customer-First Service</h3>
            <p>
              We take pride in delivering exceptional care and 100% customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          To provide outstanding car detailing services that enhance vehicle lifespan, 
          maintain beauty, and offer a premium customer experience at affordable rates.
        </p>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Ready to Transform Your Car?</h2>
        <p>Book your detailing session today and experience unmatched car care quality.</p>
        <button className="about-btn">Book Now</button>
      </section>

    </div>
  );
}
