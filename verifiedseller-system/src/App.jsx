// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import Home from "./pages/Home";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Buyer from "./pages/Buyer";
import Seller from "./pages/Seller";
// import other pages if you created them
import "./App.css";
import "./index.css";
import Footer from "./pages/Footer";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Nav itaonekana juu kwenye kila page */}
        <Nav />

        {/* Zote zinazobadilika kulingana na route */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/buyer" element={<Buyer />} />
            <Route path="/seller" element={<Seller />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>

        {/* Footer itaonekana chini kwenye kila page */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
