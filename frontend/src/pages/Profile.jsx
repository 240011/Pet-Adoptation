import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import DashboardLayout from "../components/DashboardLayout.jsx";

export default function Profile() {
  const { user, login, logout } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="wrap" style={{ paddingTop: "var(--space-16)", paddingBottom: "var(--space-16)" }}>
        <div className="empty-state">
          <h3>You're not signed in</h3>
          <p>Sign in to view and edit your profile.</p>
          <button className="btn btn-primary" onClick={() => navigate("/login")}>Sign In</button>
        </div>
      </div>
    );
  }

  function handleSave(e) {
    e.preventDefault();
    login({ ...user, name, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <DashboardLayout>
      <header style={{ marginBottom: "var(--space-6)" }}>
        <h2>My Profile</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Manage your account information and preferences.</p>
      </header>

      <form className="dash-panel" style={{ maxWidth: 480 }} onSubmit={handleSave}>
        <div className="form-field">
          <label htmlFor="profile-name" className="form-label">Full name</label>
          <input 
            id="profile-name"
            type="text" 
            className="form-input"
            value={name} 
            onChange={e => setName(e.target.value)} 
            autoComplete="name"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="profile-email" className="form-label">Email</label>
          <input 
            id="profile-email"
            type="email" 
            className="form-input"
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            autoComplete="email"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="profile-type" className="form-label">Account type</label>
          <input 
            id="profile-type"
            type="text" 
            className="form-input"
            value={user.accountType === "shelter" ? "Shelter / Organization" : "Adopter"} 
            disabled
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <button className="btn btn-primary" type="submit">Save Changes</button>
          {saved && <span style={{ color: "var(--color-success)", fontSize: "var(--text-sm)" }}>Saved ✓</span>}
        </div>
      </form>
      <button className="btn btn-ghost" style={{ marginTop: "var(--space-4)" }} onClick={() => { logout(); navigate("/"); }}>
        Sign Out
      </button>
    </DashboardLayout>
  );
}