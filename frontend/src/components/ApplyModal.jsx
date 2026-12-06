import React, { useState } from "react";
import { api } from "../api.js";

export default function ApplyModal({ pet, onClose }) {
  const [form, setForm] = useState({ 
    applicantName: "", 
    applicantEmail: "", 
    applicantPhone: "", 
    message: "" 
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");

  function update(field, value) {
    setForm(f => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.applicantName || !form.applicantEmail) {
      setError("Please fill in your name and email.");
      return;
    }
    setError("");
    setStatus("submitting");
    try {
      await api.createApplication({ petId: pet.id, ...form });
      setStatus("success");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">×</button>

        {status === "success" ? (
          <div style={{ padding: "var(--space-5) 0" }}>
            <h3 id="modal-title" style={{ fontSize: "var(--text-2xl)" }}>Application Submitted Successfully</h3>
            <p style={{ color: "var(--color-stone)", marginTop: "var(--space-4)" }}>
              Thanks, {form.applicantName.split(" ")[0]}! {pet.name}'s shelter will review your
              application and reach out by email. You can track its status any time from
              <strong> My Applications</strong>.
            </p>
            <button className="btn btn-primary btn-block" style={{ marginTop: "var(--space-5)" }} onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 id="modal-title" style={{ fontSize: "var(--text-2xl)" }}>Apply to adopt {pet.name}</h3>
            <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-2)" }}>
              A short introduction is all the shelter needs to start the conversation.
            </p>

            {error && <div className="form-error">{error}</div>}

            <div className="form-field" style={{ marginTop: "var(--space-5)" }}>
              <label className="form-label">Full name</label>
              <input 
                type="text" 
                className="form-input"
                value={form.applicantName} 
                onChange={e => update("applicantName", e.target.value)} 
                placeholder="Your full name"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Email</label>
              <input 
                type="email" 
                className="form-input"
                value={form.applicantEmail} 
                onChange={e => update("applicantEmail", e.target.value)} 
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Phone</label>
              <input 
                type="tel" 
                className="form-input"
                value={form.applicantPhone} 
                onChange={e => update("applicantPhone", e.target.value)} 
                placeholder="+977 98xxxxxxx"
              />
            </div>
            <div className="form-field">
              <label className="form-label">Why would you be a good home for {pet.name}?</label>
              <textarea 
                className="form-textarea"
                rows={4} 
                value={form.message} 
                onChange={e => update("message", e.target.value)} 
                placeholder="Tell the shelter a little about your home and experience with pets."
              />
            </div>

            <button className="btn btn-primary btn-block" type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Submitting…" : "Submit Application"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}