"use client";
import React from "react";

export default function ContactCTASection() {
  return (
    <section className="kk-section" style={{ background: "var(--surface-muted)" }}>
      <div className="kk-container" style={{ maxWidth: "640px", textAlign: "center" }}>
        <p className="kk-label">Get In Touch</p>
        <h2 className="kk-section-title" style={{ textAlign: "center" }}>
          Ready to plan your Orthodox event?
        </h2>
        <p className="kk-body" style={{ marginTop: "16px" }}>
          Whether you are planning a grand celebration or an intimate ceremony, we would love to hear from you and help shape every detail.
        </p>
        <div style={{ marginTop: "32px", display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="/contact" className="kk-btn kk-btn-primary">Start Planning</a>
          <a href="tel:+251970515050" className="kk-btn kk-btn-outline-dark">Call Us Now</a>
        </div>
      </div>
    </section>
  );
}
