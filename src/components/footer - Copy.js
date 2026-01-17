import React from "react";
import { Link } from "react-router-dom";
import "../styles/footer.css";
import logo from "../assets/motivation.png";

function Footer({ user }) {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section: Logo + Brand */}
        <div className="footer-brand">
          <img src={logo} alt="ComeBack Logo" className="footer-logo" />
          <h2 className="footer-title">ComeBack</h2>
          <p className="footer-tagline">Build Habits. Stay Consistent. Track Progress.</p>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/" className="footer-link">Home</Link></li>
            {user && <li><Link to="/dashboard" className="footer-link">Dashboard</Link></li>}
            <li><Link to="/about" className="footer-link">About</Link></li>
            {!user ? (
              <li><Link to="/login" className="footer-link">Login / Sign Up</Link></li>
            ) : null}
          </ul>
        </div>

        {/* Right Section: Contact / Extra Info */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Email: support@comeback.com</p>
          <p>Stay motivated, stay consistent!</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ComeBack. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
