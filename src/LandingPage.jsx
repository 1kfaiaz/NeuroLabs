import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import "./LandingPage.css";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    await fetch("https://formspree.io/f/xeordvgp", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    e.target.reset();
    navigate("/thank-you");
  };

  return (
    <div className="landing">
      {/* HERO */}
      <section className="hero">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-title"
        >
          Unlock Peak Mental Performance
        </motion.h1>
        <p className="hero-subtitle">
          Our next-generation nootropics are coming soon.  
          Sign up now for <strong>early access</strong> and exclusive launch rewards.
        </p>
        <Link to="/contact" className="cta">Request Early Access</Link>
      </section>

      {/* EARLY ACCESS INFO */}
      <section className="coming-soon">
        <h2>🚀 Early Access Launch</h2>
        <p>
          We’re still in closed testing.  
          Be the first to know when our formulas drop — limited early access spots available.
        </p>
        <Link to="/products" className="secondary-btn">Preview Products</Link>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="newsletter">
        <h2>Stay Updated</h2>
        <p>Enter your email to get notified when we go live:</p>
        <form className="email-form" onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="Enter your email" required />
          <button type="submit"><Mail /> Notify Me</button>
        </form>
      </section>
    </div>
  );
}
