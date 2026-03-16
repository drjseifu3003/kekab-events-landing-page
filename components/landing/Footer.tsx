"use client";
import React from "react";
import BookingDialog from "@/components/landing/BookingDialog";
import { Facebook, Instagram } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="kk-footer">
      <div className="kk-footer-grid">

        {/* LEFT - Address & Hours */}
        <div>
          <p className="kk-footer-label">Address</p>
          <p className="kk-footer-value">Addis Ababa</p>
          <p className="kk-footer-label" style={{ marginTop: "28px" }}>Opening hours</p>
          <p className="kk-footer-value">Mon-Sat: 08:00 AM - 05:00 PM</p>
        </div>

        {/* CENTER - Logo + tagline + social */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "30px", height: "30px", borderRadius: "50%",
              background: "rgba(255,255,255,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg viewBox="0 0 24 24" style={{ width: "15px", fill: "none", stroke: "#fff", strokeWidth: 1.5 }}>
                <path d="M12 3C7.5 3 4 6.5 4 11c0 3.2 1.8 6 4.5 7.5V21h7v-2.5C18.2 17 20 14.2 20 11c0-4.5-3.5-8-8-8z"/>
                <path d="M9 11c0-1.7 1.3-3 3-3s3 1.3 3 3" strokeLinecap="round"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontWeight: 700, fontSize: "22px", color: "#fff" }}>
              Kebkab Events
            </span>
          </div>

          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: "300px" }}>
            Expertly planning every detail of your Orthodox event, making each moment a cherished memory.
          </p>

          <BookingDialog
            triggerLabel="Book Your Event"
            triggerStyle={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              color: "#fff",
              border: "1.5px solid rgba(255,255,255,0.45)",
              borderRadius: "2px",
              background: "transparent",
              padding: "10px 18px",
              cursor: "pointer",
            }}
          />

          {/* Social icons */}
          <div style={{ display: "flex", gap: "12px" }}>
            <a
              href="https://www.facebook.com/kebkab_events"
              className="kk-social-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={20} color="#fff" />
            </a>
            <a
              href="https://www.instagram.com/kebkab_events"
              className="kk-social-btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={20} color="#fff" />
            </a>
                <a
                  href="https://www.tiktok.com/@kebkab_event"
                  className="kk-social-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <SiTiktok size={20} color="#fff" />
                </a>
          </div>
        </div>

        {/* RIGHT - Phone & Email */}
        <div className="text-right md:text-right">
          <p className="kk-footer-label">Phone</p>
          <p className="kk-footer-value">+251970515050</p>
          <p className="kk-footer-label" style={{ marginTop: "28px" }}>Email</p>
          <p className="kk-footer-value">kebkabevents@gmail.com</p>
        </div>

      </div>

      <div className="kk-footer-divider" />
      <p style={{ textAlign: "center", fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>
        © Copyright Kebkab Events 2026. Orthodox Event planning.
      </p>
    </footer>
  );
}