import React from "react";
import { Link } from "react-router-dom";

export default function Products() {
  return (
    <div className="page-container">
      <h1>Our Formulas</h1>
      <p>
        🧠 Our premium nootropics are currently in development.  
        Sign up for <strong>early access</strong> to be the first to experience them!
      </p>

      <div className="product-list">
        <div className="product-card">
          <h3>Focus+</h3>
          <p>Laser focus for deep work — coming soon.</p>
        </div>
        <div className="product-card">
          <h3>Memory Pro</h3>
          <p>Enhance recall and learning — early testing phase.</p>
        </div>
        <div className="product-card">
          <h3>Calm Mind</h3>
          <p>Reduce stress and think clearly — in formulation.</p>
        </div>
      </div>

      <Link to="/contact" className="cta">
        Join the Waitlist
      </Link>
    </div>
  );
}
