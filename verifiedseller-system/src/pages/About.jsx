import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="bruno">
        <h1>About Us</h1>
      </div>

      {/* Who We Are */}
      <div className="section">
        <h2>Who We Are</h2>
        <p>
          VerifiedSeller is a trusted online platform designed to connect sellers, buyers, 
          and administrators in one secure marketplace. We are passionate about making 
          digital trade simple, fast, and transparent.
        </p>
      </div>

      {/* History */}
      <div className="section">
        <h2>Our History</h2>
        <p>
          Founded in 2024, VerifiedSeller started as a small idea to empower digital sellers. 
          Over time, we have grown into a reliable platform serving thousands of users 
          by providing verified accounts, safe transactions, and a trustworthy environment.
        </p>
      </div>

      {/* Goals */}
      <div className="section">
        <h2>Our Goals</h2>
        <p>
          Our mission is to create a digital marketplace where everyone feels safe and 
          confident. We aim to continuously improve security, streamline transactions, 
          and make online business accessible to all.
        </p>
      </div>

      {/* Terms */}
      <div className="terms">
        <h3>Terms &amp; Policy</h3>
        <p>
          By using VerifiedSeller, you agree to our terms which ensure a safe trading 
          experience. We respect your privacy, protect your data, and encourage fair 
          and honest business. Any fraudulent activity is strictly prohibited and may 
          lead to account suspension.
        </p>
      </div>

      {/* Contact */}
      <div className="contact">
        <h4>Contact Us</h4>
        <p className="lead">
          Tunathamini mawasiliano na wateja wetu! Tafadhali 
           wasiliana nasi kupitia njia zifuatazo:
        </p>

        <div className="contact-info">
          <ul>
            <li><strong>📧 Email:</strong> support@verifiedseller.com</li>
            <li><strong>📞 Simu:</strong> +255 780689977</li>
            <li><strong>📍 Ofisi:</strong> Dar es Salaam-Kigamboni-Magogoni, Tanzania</li>
            <li><strong>🕒 Saa za kazi:</strong> Mon–Fri, 9:00–17:00 EAT</li>
          </ul>


           
      <p>Click below to chat with us directly on WhatsApp:</p>
      <a
        href="https://wa.me/255780689977"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "green", textDecoration: "none", cursor: "pointer" }}
      >
        WhatsApp Us
      </a>
        </div>
      </div>
    </div>
  );
}

export default About;
