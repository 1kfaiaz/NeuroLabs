import React from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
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
    <div className="page-container">
      <h1>Request Early Access</h1>
      <p>
        Want to join our private beta? Fill out the form below, and we’ll send you
        an invite when our nootropics are available for testing.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea
          name="message"
          placeholder="Why do you want early access?"
          rows="5"
        />
        <button type="submit">Request Invite</button>
      </form>
    </div>
  );
}
