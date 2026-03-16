"use client";

import React from "react";
import { CalendarCheck2, MapPin } from "lucide-react";
import BookingDialog from "@/components/landing/BookingDialog";

const CROWN_IMG   = "/images/crowns.png";
const CEREMONY_BG = "/images/ceremony-bg.avif";
const COUPLE_1    = "/images/couple-1.jpg";
const COUPLE_2    = "/images/couple-2.jpg";
const COUPLE_3    = "/images/couple-3.jpg";
const AVATARS     = [COUPLE_1, COUPLE_2, COUPLE_3, COUPLE_1];

export default function HeroSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        #home { color: #ffffff; }

        .hero-h1 {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: clamp(2.4rem, 3.5vw, 4.4rem);
          line-height: 1.06;
          letter-spacing: -0.015em;
          display: block;
          color: #fff;
          white-space: nowrap;
          margin: 0;
        }
        .card-title {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          line-height: 1.2;
          margin: 0;
          color: #fff;
        }
        .hero-subheading {
          font-family: 'Inter', sans-serif;
          margin-top: 20px;
          font-size: 16px;
          line-height: 1.75;
          color: rgba(255,255,255,0.85);
          max-width: 42ch;
          text-wrap: balance;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .hero-card-lane {
          flex: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding-bottom: 0;
        }
        .hero-card-lane-a { padding-top: 0; }
        .hero-card-lane-b {
          padding-top: 0;
          transform: translateY(-24px);
        }
        .hero-card-lane-c { padding-top: 0; }
        .hero-card-shell {
          width: 100%;
          border-radius: 14px;
          overflow: hidden;
          opacity: 0.94;
          background: #1c0914;
          box-shadow: 0 10px 20px rgba(0,0,0,0.22);
          transition: opacity .3s ease, box-shadow .28s ease, transform .28s ease;
          border: none;
        }
        .card-a .hero-card-shell { box-shadow: 0 16px 34px rgba(0,0,0,0.26); }
        .card-b .hero-card-shell { box-shadow: 0 24px 46px rgba(0,0,0,0.34); }
        .card-c .hero-card-shell { box-shadow: 0 16px 34px rgba(0,0,0,0.26); }

        @keyframes dropA {
          0%   { opacity:0; transform:translateY(-60px) rotate(-6deg); }
          65%  { opacity:1; transform:translateY(5px)   rotate(-6deg); }
          100% { opacity:1; transform:translateY(0)     rotate(-6deg); }
        }
        @keyframes dropB {
          0%   { opacity:0; transform:translateY(-60px) rotate(0deg); }
          65%  { opacity:1; transform:translateY(5px)   rotate(0deg); }
          100% { opacity:1; transform:translateY(0)     rotate(0deg); }
        }
        @keyframes dropC {
          0%   { opacity:0; transform:translateY(-60px) rotate(6deg); }
          65%  { opacity:1; transform:translateY(5px)   rotate(6deg); }
          100% { opacity:1; transform:translateY(0)     rotate(6deg); }
        }
        @keyframes swingA { 0%{transform:rotate(-7deg);} 100%{transform:rotate(-2deg);} }
        @keyframes swingB { 0%{transform:rotate(-2deg);} 100%{transform:rotate(2deg);}  }
        @keyframes swingC { 0%{transform:rotate(2deg);}  100%{transform:rotate(7deg);}  }

        .card-a {
          animation: dropA .9s .1s both, swingA 5s ease-in-out 1s infinite alternate;
          transform-origin: top center; cursor: pointer;
        }
        .card-b {
          animation: dropB .9s .35s both, swingB 4.5s ease-in-out 1.2s infinite alternate;
          transform-origin: top center; cursor: pointer;
        }
        .card-c {
          animation: dropC .9s .6s both, swingC 5.2s ease-in-out 1.45s infinite alternate;
          transform-origin: top center; cursor: pointer;
        }
        .card-a:hover, .card-b:hover, .card-c:hover {
          animation-play-state: paused, paused;
          transform: rotate(0deg) scale(1.05) !important;
          transition: transform .3s;
        }
        .card-a:hover .hero-card-shell,
        .card-b:hover .hero-card-shell,
        .card-c:hover .hero-card-shell {
          opacity: 1;
          box-shadow: 0 30px 58px rgba(0,0,0,0.46);
        }
        .hero-cta-btn {
          font-family: 'Inter', sans-serif;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          border: 1.5px solid rgba(255,255,255,0.55);
          border-radius: 2px;
          padding: 11px 26px;
          background: rgba(255,255,255,0.02);
          cursor: pointer;
          transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .hero-cta-btn:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.82);
          box-shadow: 0 10px 24px rgba(0,0,0,0.28);
          transform: translateY(-1px);
        }
        .hero-cta-btn:active {
          transform: translateY(0);
          background: rgba(255,255,255,0.18);
          box-shadow: 0 6px 14px rgba(0,0,0,0.22);
        }
        .hero-cta-btn:focus-visible {
          outline: 2px solid #C9A84C;
          outline-offset: 2px;
          border-color: #C9A84C;
        }

        @media (max-width: 1022px) {
          #home {
            padding-left: 4px !important;
            padding-right: 4px !important;
          }
          .hero-grid {
            gap: 28px !important;
            padding-top: 10px !important;
            padding-bottom: 10px !important;
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .hero-grid.container {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .hero-left {
            padding: 18px 6px 14px 8px !important;
            max-width: 430px !important;
          }
          .cards-col {
            width: min(580px, 45vw) !important;
            padding: 2px 2px 2px 10px !important;
          }
        }

        @media (max-width: 900px) {
          #home {
            padding-left: 0 !important;
            padding-right: 0 !important;
            padding-top: 68px !important;
          }
          .hero-grid {
            display: flex !important;
            flex-direction: column !important;
            width: 100% !important;
            max-width: none !important;
            gap: 0 !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
          .hero-grid.container {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .cards-col { display: none !important; }
          .hero-left {
            width: 100% !important;
            max-width: none !important;
            padding: 24px 16px 32px !important;
            align-items: center !important;
            text-align: center !important;
          }
          .hero-crown {
            align-self: center !important;
          }
          .hero-h1   { white-space: normal !important; font-size: clamp(2.7rem, 10vw, 4rem) !important; }
          .hero-subheading {
            max-width: 100% !important;
            margin-left: auto !important;
            margin-right: auto !important;
            display: block !important;
            -webkit-line-clamp: unset !important;
            -webkit-box-orient: unset !important;
            overflow: visible !important;
          }
          .hero-avatars-wrap {
            width: 100% !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 14px !important;
          }
          .hero-avatars-stat {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>

      <section
        id="home"
        className="flex items-center justify-center text-white relative"
        style={{
          position: "relative",
          width: "100%",
          height: "auto",
          maxHeight: "100svh",
          overflow: "visible",
          backgroundImage: `url(${CEREMONY_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "0 10px",
        }}
      >
        {/* overlay */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "linear-gradient(155deg,rgba(35,4,24,0.96) 0%,rgba(85,14,56,0.92) 55%,rgba(100,18,64,0.94) 100%)",
        }} />

        {/* ── grid wrapper - max-w-7xl, centred ── */}
        <div
          className="hero-grid container mx-auto px-6 lg:px-10 2xl:px-12"
          style={{
            position: "relative", zIndex: 10,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            overflow: "visible",
            gap: "clamp(88px, 8vw, 148px)",
            paddingTop: "48px",
            paddingBottom: "36px",
          }}
        >

          {/* ══ LEFT ══ */}
          <div
            className="hero-left"
            style={{
              display: "flex", flexDirection: "column", justifyContent: "center",
              flex: "0 1 520px",
              maxWidth: "520px",
              minWidth: 0,
              padding: "100px 8px 60px 12px",
              position: "relative",
              zIndex: 2,
            }}
          >
            <img src={CROWN_IMG} alt="crowns" className="hero-crown" style={{
              height: "96px", width: "auto", objectFit: "contain",
              alignSelf: "flex-start", marginBottom: "24px",
              filter: "drop-shadow(0 6px 24px rgba(201,168,76,0.55))",
            }} />

            <span className="hero-h1">Orthodox Event Perfected.</span>
            <span className="hero-h1" style={{ marginTop: "4px" }}>One Day, Memories Forever.</span>

            <p className="hero-subheading">
              Expertly planning every detail of your Orthodox event,
              ensuring each moment becomes a cherished memory.
            </p>

            {/* avatars */}
            <div className="hero-avatars-wrap" style={{ marginTop: "36px", display: "flex", alignItems: "center", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                {AVATARS.map((src, i) => (
                  <div key={i} style={{
                    width: "48px", height: "48px", borderRadius: "50%",
                    border: "2.5px solid rgba(60,10,42,0.9)",
                    marginLeft: i === 0 ? "0" : "-13px",
                    overflow: "hidden", position: "relative",
                    background: "rgba(95,18,63,0.6)", zIndex: 4 - i, flexShrink: 0,
                  }}>
                    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  </div>
                ))}
              </div>
              <div className="hero-avatars-stat flex items-center gap-2">
                <p style={{ fontFamily: "Inter,sans-serif", fontSize: "40px", fontWeight: 700, lineHeight: 1 }}>1k+</p>
                <div className="flex flex-col gap-1 text-left">
                  <p style={{ fontFamily: "Inter,sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginTop: "5px", lineHeight: 1.5 }}>
                    Orthodox Events
                  </p>
                  <p style={{ fontFamily: "Inter,sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginTop: "5px", lineHeight: 1.5 }}>
                    Unforgettable Memories.
                  </p>

                </div>
              </div>
            </div>

            <div style={{ marginTop: "32px" }}>
              <BookingDialog
                triggerLabel="Book Your Event"
                triggerClassName="hero-cta-btn"
              />
            </div>
          </div>

          <div
            className="cards-col"
            style={{
              display: "flex",
              flexDirection: "row",
              width: "min(700px, 48vw)",
              maxWidth: "700px",
              height: "100%",
              flex: "0 0 auto",
              alignItems: "center",
              gap: "22px",
              padding: "12px 6px 12px 44px",
              marginLeft: "auto",
              justifyContent: "center",
              overflow: "visible",
              position: "relative",
              zIndex: 1,
            }}
          >

            <div className="hero-card-lane hero-card-lane-a">
              <div className="card-a" style={{ width: "94%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: "1px", height: "80px", background: "rgba(255,255,255,0.3)", flexShrink: 0 }} />
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgba(255,255,255,0.55)", flexShrink: 0 }} />
                <div className="hero-card-shell">
                  <div style={{ position: "relative", height: "260px", background: "#2e0820", overflow: "hidden" }}>
                    <img src={COUPLE_1} alt="Mikael & Sara" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }}
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55px", background: "linear-gradient(to top,#1c0914,transparent)", zIndex: 2 }} />
                  </div>
                  <div style={{ padding: "13px 14px 15px" }}>
                    <p className="card-title" style={{ fontSize: "14px" }}>Mikael &amp; Sara</p>
                    <p style={{ fontFamily: "Inter,sans-serif", marginTop: "7px", fontSize: "11px", color: "#C9A84C", display: "flex", alignItems: "center", gap: "4px" }}>
                      <CalendarCheck2 style={{ width: "10px", height: "10px", flexShrink: 0, color: "#C9A84C" }} /> Nov 2024
                    </p>
                    <p style={{ fontFamily: "Inter,sans-serif", marginTop: "4px", fontSize: "11px", color: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", gap: "4px" }}>
                      <MapPin style={{ width: "10px", height: "10px", flexShrink: 0, color: "rgba(255,255,255,0.45)" }} /> Addis Ababa
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-card-lane hero-card-lane-b">
              <div className="card-b" style={{ width: "98%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: "1px", height: "160px", background: "rgba(255,255,255,0.38)", flexShrink: 0 }} />
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "rgba(255,255,255,0.65)", flexShrink: 0 }} />
                <div className="hero-card-shell">
                  <div style={{ position: "relative", height: "295px", background: "#2e0820", overflow: "hidden" }}>
                    <img src={COUPLE_2} alt="Dawit & Hiwot" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }}
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "64px", background: "linear-gradient(to top,#1c0914,transparent)", zIndex: 2 }} />
                  </div>
                  <div style={{ padding: "14px 15px 16px" }}>
                    <p className="card-title" style={{ fontSize: "14px" }}>Dawit &amp; Hiwot</p>
                    <p style={{ fontFamily: "Inter,sans-serif", marginTop: "7px", fontSize: "11px", color: "#C9A84C", display: "flex", alignItems: "center", gap: "4px" }}>
                      <CalendarCheck2 style={{ width: "10px", height: "10px", flexShrink: 0, color: "#C9A84C" }} /> Oct 2024
                    </p>
                    <p style={{ fontFamily: "Inter,sans-serif", marginTop: "4px", fontSize: "11px", color: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", gap: "4px" }}>
                      <MapPin style={{ width: "10px", height: "10px", flexShrink: 0, color: "rgba(255,255,255,0.45)" }} /> Bahir Dar
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-card-lane hero-card-lane-c">
              <div className="card-c" style={{ width: "94%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: "1px", height: "115px", background: "rgba(255,255,255,0.3)", flexShrink: 0 }} />
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgba(255,255,255,0.55)", flexShrink: 0 }} />
                <div className="hero-card-shell">
                  <div style={{ position: "relative", height: "260px", background: "#2e0820", overflow: "hidden" }}>
                    <img src={COUPLE_3} alt="Bereket & Eferata" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1 }}
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55px", background: "linear-gradient(to top,#1c0914,transparent)", zIndex: 2 }} />
                  </div>
                  <div style={{ padding: "13px 14px 15px" }}>
                    <p className="card-title" style={{ fontSize: "14px" }}>Bereket &amp; Eferata</p>
                    <p style={{ fontFamily: "Inter,sans-serif", marginTop: "7px", fontSize: "11px", color: "#C9A84C", display: "flex", alignItems: "center", gap: "4px" }}>
                      <CalendarCheck2 style={{ width: "10px", height: "10px", flexShrink: 0, color: "#C9A84C" }} /> Aug 2024
                    </p>
                    <p style={{ fontFamily: "Inter,sans-serif", marginTop: "4px", fontSize: "11px", color: "rgba(255,255,255,0.45)", display: "flex", alignItems: "center", gap: "4px" }}>
                      <MapPin style={{ width: "10px", height: "10px", flexShrink: 0, color: "rgba(255,255,255,0.45)" }} /> Gondar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}