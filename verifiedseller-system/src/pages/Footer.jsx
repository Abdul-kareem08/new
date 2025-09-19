// src/pages/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../App.css"; // kutumia App.css kwa style ulivyotaka


const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; 2025 VerifiedSeller. All rights reserved.</p>
      <p>
        <Link to="/about">Terms & Policy</Link> {" "}
        <Link to="/about">Contact</Link>
      </p>
    </footer>
  );
};

export default Footer;
