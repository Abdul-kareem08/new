import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <section className="hero">
        <h1>Welcome to VerifiedSeller</h1>
      </section>

      <section className="cards">
        <Link to="/about" className="card-link">
          <div className="card">
            <h3>About Us</h3>
            <p>Learn more about our mission and values, and how we help sellers and buyers connect safely.</p>
          </div>
        </Link>

        <Link to="/seller" className="card-link">
          <div className="card">
            <h3>Seller</h3>
            <p>Join our platform as a seller and reach thousands of different buyers easily and securely.</p>
          </div>
        </Link>

        <Link to="/buyer" className="card-link">
          <div className="card">
            <h3>Buyer</h3>
            <p>Find verified sellers with confidence and get the best products at great prices.</p>
          </div>
        </Link>

        <Link to="/admin" className="card-link">
          <div className="card">
            <h3>Admin</h3>
            <p>Manager of the platform</p>
          </div>
        </Link>
      </section>

    </div>
  );
}

export default Home;
