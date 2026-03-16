"use client";

const API_URL = process.env.NEXT_PUBLIC_BOOKING_API_URL || "http://localhost:3000/api/public/bookings";

import React, { useMemo, useRef, useState } from "react";

const INFO = [
  { label: "Address", value: "Addis Ababa"},
  { label: "Phone", value: "+251970515050" },
  { label: "Email", value: "kebkabevents@gmail.com"},
  { label: "Hours", value: "Mon-Sat: 08:00 AM - 05:00 PM"},
];


type BookingForm = {
  name: string;
  phone: string;
  weddingDate: string;
  weddingPlace: string;
};

const INITIAL_FORM: BookingForm = {
  name: "",
  phone: "",
  weddingDate: "",
  weddingPlace: "",
};


function todayIsoDate() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function countDigits(value: string) {
  return (value.match(/\d/g) || []).length;
}

function validateBooking(form: BookingForm): Partial<Record<keyof BookingForm, string>> {
  const errors: Partial<Record<keyof BookingForm, string>> = {};
  const today = todayIsoDate();

  if (form.name.trim().length < 2) {
    errors.name = "Please enter at least 2 characters for your name.";
  }

  if (form.phone.trim().length < 7 || countDigits(form.phone) < 9) {
    errors.phone = "Phone must be at least 7 characters and include 9 digits.";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.weddingDate)) {
    errors.weddingDate = "Please use the format YYYY-MM-DD.";
  } else if (form.weddingDate < today) {
    errors.weddingDate = "Wedding date cannot be in the past.";
  }

  if (form.weddingPlace.trim().length < 2) {
    errors.weddingPlace = "Please enter at least 2 characters for wedding place.";
  }

  return errors;
}


export default function ContactFormSection() {
  const [form, setForm] = useState<BookingForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const firstInputRef = useRef<HTMLInputElement>(null);

  const minDate = useMemo(() => todayIsoDate(), []);

  function updateField(field: keyof BookingForm, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
    setSubmitError("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formErrors = validateBooking(form);
    setErrors(formErrors);
    setSubmitError("");
    setSuccessMessage("");

    if (Object.keys(formErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          weddingDate: form.weddingDate,
          weddingPlace: form.weddingPlace.trim(),
        }),
      });

      if (!response.ok) {
        let message = "Could not submit booking right now. Please try again.";
        try {
          const data = await response.json();
          if (typeof data?.message === "string" && data.message.trim()) {
            message = data.message;
          }
        } catch {
          // Keep fallback message when the server response is not JSON.
        }
        throw new Error(message);
      }

      setSuccessMessage("Your booking request has been sent. We will contact you shortly.");
      setForm(INITIAL_FORM);
      setErrors({});
      window.setTimeout(() => {
        firstInputRef.current?.focus();
      }, 30);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className="kk-section"
      style={{
        background: "#FFFFFF",
        //   "radial-gradient(circle at top right, rgba(95,18,63,0.08), transparent 32%), linear-gradient(180deg, var(--surface) 0%, var(--surface-muted) 100%)",
        paddingTop: "160px",
      }}
    >
      <div className="kk-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.95fr_1.3fr] md:gap-14 xl:gap-20 items-start">

          <div className="md:sticky md:top-[100px]">
            <p className="kk-label">Contact</p>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)",
                fontWeight: 600,
                lineHeight: 1.12,
                color: "var(--text)",
                margin: "10px 0 0",
              }}
            >
              Let's plan your
              <br />
              <em style={{ fontStyle: "italic", color: "var(--primary)" }}>Orthodox Event</em>
            </h1>

            <div style={{ marginTop: "40px", display: "flex", flexDirection: "column" }}>
              {INFO.map((item, index) => (
                <div
                  key={item.label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "88px 1fr",
                    gap: "16px",
                    padding: "16px 0",
                    borderTop: index === 0 ? "1px solid var(--border)" : "none",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--text-3)",
                      paddingTop: "2px",
                    }}
                  >
                    {item.label}
                  </span>
                  <div>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontSize: "18px",
                        fontWeight: 600,
                        color: "var(--text)",
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid rgba(46, 26, 36, 0.10)",
              borderRadius: "18px",
              padding: "24px",
              boxShadow: "0 30px 90px rgba(22, 17, 19, 0.12)",
            }}
            className="md:p-10"
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "28px", flexWrap: "wrap" }}>
              <div>
                <p className="kk-label">Book Your Event</p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "28px",
                    fontWeight: 600,
                    color: "var(--text)",
                    margin: "8px 0 0",
                  }}
                >
                  Booking Request
                </h2>
              </div>
            </div>

            {successMessage ? (
              <div style={{ textAlign: "center", padding: "52px 24px" }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    border: "1.5px solid rgba(95, 18, 63, 0.2)",
                    background: "rgba(95, 18, 63, 0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 18px",
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: "24px" }}>
                    <polyline
                      points="20 6 9 17 4 12"
                      stroke="var(--primary)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "28px",
                    fontWeight: 600,
                    color: "var(--text)",
                    margin: 0,
                  }}
                >
                  Booking received
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "var(--text-2)",
                    marginTop: "10px",
                    lineHeight: 1.7,
                  }}
                >
                  {successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessMessage("");
                    setSubmitError("");
                  }}
                  style={{
                    marginTop: "24px",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--primary)",
                    background: "transparent",
                    border: "1.5px solid var(--primary)",
                    borderRadius: "10px",
                    padding: "10px 18px",
                    cursor: "pointer",
                  }}
                >
                  Book another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: "12px", fontWeight: 500, color: "var(--text-secondary, var(--text-2))", fontFamily: "Inter, sans-serif" }}>Name *</label>
                    <input
                      ref={firstInputRef}
                      type="text"
                      value={form.name}
                      onChange={event => updateField("name", event.target.value)}
                      style={{ width: "100%", borderRadius: "10px", border: "1px solid rgba(46, 26, 36, 0.12)", background: "#fff", padding: "12px 14px", fontSize: "14px", color: "var(--text)", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
                      placeholder="e.g. Selam Tesfaye"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      required
                    />
                    {errors.name && <p style={{ marginTop: "4px", fontSize: "12px", color: "#b42318", fontFamily: "Inter, sans-serif" }}>{errors.name}</p>}
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: "12px", fontWeight: 500, color: "var(--text-secondary, var(--text-2))", fontFamily: "Inter, sans-serif" }}>Phone *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={event => updateField("phone", event.target.value)}
                      style={{ width: "100%", borderRadius: "10px", border: "1px solid rgba(46, 26, 36, 0.12)", background: "#fff", padding: "12px 14px", fontSize: "14px", color: "var(--text)", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
                      placeholder="e.g. +251 911 123 456"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      required
                    />
                    {errors.phone && <p style={{ marginTop: "4px", fontSize: "12px", color: "#b42318", fontFamily: "Inter, sans-serif" }}>{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" style={{ marginTop: "16px" }}>
                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: "12px", fontWeight: 500, color: "var(--text-secondary, var(--text-2))", fontFamily: "Inter, sans-serif" }}>Wedding Date *</label>
                    <input
                      type="date"
                      value={form.weddingDate}
                      min={minDate}
                      onChange={event => updateField("weddingDate", event.target.value)}
                      style={{ width: "100%", borderRadius: "10px", border: "1px solid rgba(46, 26, 36, 0.12)", background: "#fff", padding: "12px 14px", fontSize: "14px", color: "var(--text)", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
                      aria-invalid={Boolean(errors.weddingDate)}
                      required
                    />
                    {errors.weddingDate && <p style={{ marginTop: "4px", fontSize: "12px", color: "#b42318", fontFamily: "Inter, sans-serif" }}>{errors.weddingDate}</p>}
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: "6px", fontSize: "12px", fontWeight: 500, color: "var(--text-secondary, var(--text-2))", fontFamily: "Inter, sans-serif" }}>Wedding Place *</label>
                    <input
                      type="text"
                      value={form.weddingPlace}
                      onChange={event => updateField("weddingPlace", event.target.value)}
                      style={{ width: "100%", borderRadius: "10px", border: "1px solid rgba(46, 26, 36, 0.12)", background: "#fff", padding: "12px 14px", fontSize: "14px", color: "var(--text)", outline: "none", fontFamily: "Inter, sans-serif", boxSizing: "border-box" }}
                      placeholder="e.g. Addis Ababa"
                      autoComplete="off"
                      aria-invalid={Boolean(errors.weddingPlace)}
                      required
                    />
                    {errors.weddingPlace && <p style={{ marginTop: "4px", fontSize: "12px", color: "#b42318", fontFamily: "Inter, sans-serif" }}>{errors.weddingPlace}</p>}
                  </div>
                </div>

                {submitError ? (
                  <p style={{ marginTop: "14px", fontSize: "13px", color: "#b42318", background: "#fff4f6", border: "1px solid #f1c5cf", padding: "10px 12px", borderRadius: "10px" }}>{submitError}</p>
                ) : null}

                <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end", gap: "12px", flexWrap: "wrap" }}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      borderRadius: "10px",
                      padding: "12px 18px",
                      fontSize: "14px",
                      fontWeight: 600,
                      border: "none",
                      cursor: isSubmitting ? "wait" : "pointer",
                      background: "var(--primary)",
                      color: "#fff",
                      transition: "opacity 0.15s ease, transform 0.15s ease",
                      opacity: isSubmitting ? 0.8 : 1,
                    }}
                    onMouseEnter={event => {
                      if (!isSubmitting) {
                        event.currentTarget.style.opacity = "0.92";
                      }
                    }}
                    onMouseLeave={event => {
                      event.currentTarget.style.opacity = isSubmitting ? "0.8" : "1";
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div
          style={{
            marginTop: "36px",
            borderRadius: "18px",
            overflow: "hidden",
            border: "1px solid rgba(46, 26, 36, 0.10)",
            boxShadow: "0 24px 80px rgba(22, 17, 19, 0.10)",
            background: "#fff",
          }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3242.8369826209955!2d38.778475274024636!3d9.003144291057154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85004d2da06f%3A0x1839f963c7f32067!2zS2Via2FiIGV2ZW50cyAtIOGKqOGJpeGKq-GJpSDhiqThiajhipXhibXhiLU!5e1!3m2!1sen!2set!4v1773598580279!5m2!1sen!2set"
            width="100%"
            height="420"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kebkab Events location map"
          />
        </div>
      </div>
    </section>
  );
}