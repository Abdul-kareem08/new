// src/components/Nav.jsx
import React from "react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/buyer">Buyer</Link></li>
        <li><Link to="/seller">Seller</Link></li>
      </ul>
    </nav>
  );
}

export default Nav;
