"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type BookingForm = {
  name: string;
  phone: string;
  weddingDate: string;
  weddingPlace: string;
};

type BookingDialogProps = {
  triggerLabel: string;
  triggerStyle?: React.CSSProperties;
  triggerClassName?: string;
  onTriggerClick?: () => void;
};

const INITIAL_FORM: BookingForm = {
  name: "",
  phone: "",
  weddingDate: "",
  weddingPlace: "",
};

const API_URL = process.env.NEXT_PUBLIC_BOOKING_API_URL || "http://localhost:3000/api/public/bookings";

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

export default function BookingDialog({
  triggerLabel,
  triggerStyle,
  triggerClassName,
  onTriggerClick,
}: BookingDialogProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<BookingForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const firstInputRef = useRef<HTMLInputElement>(null);

  const minDate = useMemo(() => todayIsoDate(), []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 20);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  function handleOpen() {
    onTriggerClick?.();
    setOpen(true);
    setSubmitError("");
    setSuccessMessage("");
  }

  function closeDialog() {
    setOpen(false);
  }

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
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <style>{`
        .kk-booking-shell {
          animation: kkBookingIn 240ms cubic-bezier(.22,.68,0,1.2);
        }
        .kk-booking-overlay {
          position: fixed;
          inset: 0;
          z-index: 2147483000;
          display: grid;
          place-items: center;
          min-height: 100dvh;
          overflow-y: auto;
          background: rgba(20, 8, 16, 0.62);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          padding: 22px 16px;
        }
        .kk-booking-card {
          width: 100%;
          max-width: 700px;
          max-height: min(92dvh, 780px);
          overflow-y: auto;
          border-radius: 16px;
          border: 1px solid var(--border-subtle, var(--border));
          background: #fff;
          color: #000;
          padding: 22px;
          box-shadow: 0 36px 100px rgba(22, 17, 19, 0.32);
          text-align: left !important;
        }
        .kk-booking-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .kk-booking-label {
          display: block;
          margin-bottom: 4px;
          font-size: 12px;
          font-weight: 500;
          color: #000;
          text-align: left !important;
        }
        .kk-booking-help {
          margin-top: 8px;
          font-size: 12px;
          color: #000;
        }
        .kk-booking-error {
          margin-top: 4px;
          font-size: 12px;
          color: var(--error, #b42318);
        }
        .kk-booking-btn-row {
          margin-top: 24px;
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 12px;
        }
        .kk-booking-grid label {
          text-align: left !important;
        }
        .kk-booking-btn {
          border-radius: 10px;
          padding: 10px 16px;
          font-size: 14px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: opacity 0.15s ease;
        }
        .kk-booking-btn:hover {
          opacity: 0.92;
        }
        .kk-booking-btn-secondary {
          background: #fff;
          color: #000;
          border: 1px solid var(--border-subtle, var(--border));
        }
        .kk-booking-btn-primary {
          background: var(--primary);
          color: #fff;
        }
        .kk-booking-card .kk-input {
          color: #000;
          background: #fff;
          border-color: #e9d8e2;
        }
        .kk-booking-card .kk-input::placeholder {
          color: #a17a8f;
        }
        @keyframes kkBookingIn {
          from { opacity: 0; transform: translateY(8px) scale(0.985); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (max-width: 740px) {
          .kk-booking-overlay {
            padding: 12px;
          }
          .kk-booking-card {
            max-height: calc(100dvh - 24px);
            border-radius: 14px;
            padding: 16px;
          }
          .kk-booking-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <button
        type="button"
        className={triggerClassName}
        style={triggerStyle}
        onClick={handleOpen}
      >
        {triggerLabel}
      </button>

      {open && (
        <div
          role="presentation"
          onClick={closeDialog}
          className="kk-booking-overlay"
          aria-hidden={false}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Book your event"
            onClick={event => event.stopPropagation()}
            className="kk-booking-shell kk-booking-card"
            style={{
              backgroundColor: "#ffffff",
              color: "#000",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "20px",
                    lineHeight: 1.2,
                    marginTop: "0",
                    color: "#000",
                  }}
                >
                  Book Your Event
                </h3>
              </div>

              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close booking dialog"
                style={{
                  border: "1px solid var(--border-subtle, var(--border))",
                  background: "#fff",
                  color: "#000",
                  width: "34px",
                  height: "34px",
                  borderRadius: "999px",
                  fontSize: "18px",
                  lineHeight: 1,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate style={{ color: "#000" }}>
              <div className="kk-booking-grid">
                <label style={{ display: "block" }}>
                  <span className="kk-booking-label" style={{ color: "#000" }}>Name *</span>
                  <input
                    ref={firstInputRef}
                    type="text"
                    value={form.name}
                    onChange={event => updateField("name", event.target.value)}
                    className="kk-input"
                    style={{ color: "#000", backgroundColor: "#ffffff", borderColor: "#e9d8e2" }}
                    placeholder="e.g. Selam Tesfaye"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    required
                  />
                  {errors.name && <p className="kk-booking-error">{errors.name}</p>}
                </label>

                <label style={{ display: "block" }}>
                  <span className="kk-booking-label" style={{ color: "#000" }}>Phone *</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={event => updateField("phone", event.target.value)}
                    className="kk-input"
                    style={{ color: "#000", backgroundColor: "#ffffff", borderColor: "#e9d8e2" }}
                    placeholder="e.g. +251 911 123 456"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    required
                  />
                  {errors.phone && <p className="kk-booking-error">{errors.phone}</p>}
                </label>

                <label style={{ display: "block" }}>
                  <span className="kk-booking-label" style={{ color: "#000" }}>Wedding Date *</span>
                  <input
                    type="date"
                    value={form.weddingDate}
                    min={minDate}
                    onChange={event => updateField("weddingDate", event.target.value)}
                    className="kk-input"
                    style={{ color: "#000", backgroundColor: "#ffffff", borderColor: "#e9d8e2" }}
                    aria-invalid={Boolean(errors.weddingDate)}
                    required
                  />
                  {errors.weddingDate && <p className="kk-booking-error">{errors.weddingDate}</p>}
                </label>

                <label style={{ display: "block" }}>
                  <span className="kk-booking-label" style={{ color: "#000" }}>Wedding Place *</span>
                  <input
                    type="text"
                    value={form.weddingPlace}
                    onChange={event => updateField("weddingPlace", event.target.value)}
                    className="kk-input"
                    style={{ color: "#000", backgroundColor: "#ffffff", borderColor: "#e9d8e2" }}
                    placeholder="e.g. Addis Ababa"
                    autoComplete="off"
                    aria-invalid={Boolean(errors.weddingPlace)}
                    required
                  />
                  {errors.weddingPlace && <p className="kk-booking-error">{errors.weddingPlace}</p>}
                </label>
              </div>

              {submitError && (
                <div
                  style={{
                    marginTop: "14px",
                    border: "1px solid #f1c5cf",
                    background: "#fff4f6",
                    color: "var(--error, #b42318)",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    fontSize: "13px",
                  }}
                >
                  {submitError}
                </div>
              )}

              {successMessage && (
                <div
                  style={{
                    marginTop: "14px",
                    border: "1px solid #b7dfc8",
                    background: "#eef9f1",
                    color: "#1f6f43",
                    padding: "10px 12px",
                    borderRadius: "10px",
                    fontSize: "13px",
                  }}
                >
                  {successMessage}
                </div>
              )}

              <div className="kk-booking-btn-row">
                <button
                  type="button"
                  onClick={closeDialog}
                  className="kk-booking-btn kk-booking-btn-secondary"
                  style={{ color: "#000", backgroundColor: "#ffffff" }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="kk-booking-btn kk-booking-btn-primary"
                  style={{
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    opacity: isSubmitting ? 0.7 : 1,
                  }}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}