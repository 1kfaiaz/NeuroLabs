import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import LandingPage from "./LandingPage";
import Products from "./Products";
import About from "./About";
import Contact from "./Contact";
import "./App.css";

export default function App() {
  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">🧠 NeuroLabs</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <p>© {new Date().getFullYear()} NeuroLabs — Early Access Edition</p>
      </footer>
    </div>
  );
}
