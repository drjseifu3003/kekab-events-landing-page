"use client";
import React from "react";

const WEDDINGS = [
  { name: "Mikael & Sara",  date: "November 2024", location: "Addis Ababa", img: "/images/couple-1.jpg" },
  { name: "Dawit & Hiwot",  date: "October 2024",  location: "Bahir Dar",   img: "/images/couple-2.jpg" },
  { name: "Eferata & Bereket",  date: "August 2024",   location: "Gondar",      img: "/images/couple-3.jpg" },
];

export default function AboutWeddingsSection() {
  return (
    <section className="kk-section" style={{ background: "var(--surface-muted)" }}>
      <div className="kk-container">

        {/* Header */}
        <div style={{ marginBottom: "34px" }}>
          <div>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 600, color: "var(--text)", margin: 0, lineHeight: 1.15,
            }}>Our Featured Celebrations</h2>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {WEDDINGS.map(w => (
            <div key={w.name} style={{ position: "relative", overflow: "hidden", height: "400px", borderRadius: "14px" }}>
              <img src={w.img} alt={w.name} style={{
                width: "100%", height: "100%", objectFit: "cover", display: "block",
                transition: "transform 0.5s ease",
              }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
              <div style={{
                position: "absolute", left: 0, right: 0, bottom: 0, height: "44%",
                background: "linear-gradient(to top, rgba(28,9,20,0.94) 0%, rgba(95,18,63,0.68) 58%, transparent 100%)",
                pointerEvents: "none",
              }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, padding: "24px 28px" }}>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "20px", fontWeight: 600,
                  color: "#fff", margin: 0,
                }}>{w.name}</p>
                <p style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "10px", fontWeight: 500,
                  letterSpacing: "0.13em", textTransform: "uppercase" as const,
                  color: "rgba(255,255,255,0.5)", marginTop: "5px",
                }}>{w.location} · {w.date}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}