import { useState } from "react";
import "./App.css";

export default function Contacts() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! Thank you for contacting us.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      <div className="contact-card">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Send us a message below.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows="6"
            required
          />

          <button type="submit" className="send-btn">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <h3>Contact Info</h3>
          <p>📍 Nairobi, Kenya</p>
          <p>📞 +254 741 427584</p>
          <p>📧 aleckipchumba@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
