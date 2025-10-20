import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";

export default function ThankYou() {
  useEffect(() => {
    // small burst on mount
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  const pageStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "70vh",
    background: "linear-gradient(135deg, #e8f0ff, #ffffff)",
    textAlign: "center",
  };

  const cardStyle = {
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 6px 25px rgba(0,0,0,0.08)",
    padding: "60px 40px",
    maxWidth: "500px",
  };

  const buttonStyle = {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "12px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: 600,
    margin: "10px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={{ color: "#2563eb", fontSize: "2.5rem", marginBottom: "15px" }}>
          🎉 Thank You!
        </h1>
        <p style={{ color: "#374151", fontSize: "1.1rem", lineHeight: 1.6, marginBottom: "30px" }}>
          You’re officially on our <strong>Early Access</strong> list.  
          We’ll email you as soon as we launch.
        </p>
        <div>
          <Link to="/" style={buttonStyle}>Back to Home</Link>
          <Link to="/products" style={{ ...buttonStyle, background: "#e5e7eb", color: "#1f2937" }}>
            Preview Products
          </Link>
        </div>
      </div>
    </div>
  );
}
