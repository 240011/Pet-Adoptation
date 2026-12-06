import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { dogPhoto, petImgFallback } from "../petImages.js";

export default function SignIn() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("adopter");
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInError, setSignInError] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  function handleSignIn(e) {
    e.preventDefault();
    if (!signInEmail || !signInPassword) {
      setSignInError("Please enter your email and password.");
      return;
    }
    setSignInError("");
    const name = signInEmail.split("@")[0].replace(/[._]/g, " ");
    login({ name: name.charAt(0).toUpperCase() + name.slice(1), email: signInEmail, accountType });
    navigate("/dashboard");
  }

  return (
    <div>
      {/* Z-PATTERN: Left side - Brand/Visual, Right side - Form */}
      <div className="auth-split">
        <aside className="auth-art" aria-hidden="true">
          <img src={dogPhoto(800, 900, 4)} onError={petImgFallback("Dog")} alt="Dog and cat together" />
          <div className="overlay" />
          <div className="overlay-text">
            <h3>Welcome back to PetAdopt Nepal</h3>
            <p>Continue your search for a new best friend.</p>
          </div>
        </aside>
        <main className="auth-form">
          <div className="inner">
            <header style={{ marginBottom: "var(--space-6)" }}>
              <h2>Sign In</h2>
              <p className="subtitle">
                New here? <Link to="/signup" style={{ color: "var(--color-primary)", fontWeight: "var(--font-semibold)", textDecoration: "underline", textUnderlineOffset: "2px" }}>Create an account</Link>
              </p>
            </header>
            <form onSubmit={handleSignIn}>
              {signInError && <div className="form-error" style={{ marginBottom: "var(--space-4)" }}>{signInError}</div>}
              
              <div className="type-toggle" role="group" aria-label="Account type">
                <button 
                  type="button" 
                  className={accountType === "adopter" ? "selected" : ""} 
                  onClick={() => setAccountType("adopter")}
                  aria-pressed={accountType === "adopter"}
                >
                  User / Adopter
                </button>
                <button 
                  type="button" 
                  className={accountType === "shelter" ? "selected" : ""} 
                  onClick={() => setAccountType("shelter")}
                  aria-pressed={accountType === "shelter"}
                >
                  Shelter / Organization
                </button>
              </div>

              <div className="form-field" style={{ marginTop: "var(--space-5)" }}>
                <label htmlFor="signin-email" className="form-label">Email</label>
                <input 
                  id="signin-email"
                  type="email" 
                  className="form-input"
                  placeholder="you@example.com" 
                  value={signInEmail} 
                  onChange={e => setSignInEmail(e.target.value)} 
                  autoComplete="email"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="signin-password" className="form-label">Password</label>
                <input 
                  id="signin-password"
                  type="password" 
                  className="form-input"
                  placeholder="••••••••" 
                  value={signInPassword} 
                  onChange={e => setSignInPassword(e.target.value)} 
                  autoComplete="current-password"
                  required
                />
              </div>
              <div className="divider" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "var(--space-4) 0" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>
                  <input type="checkbox" /> Remember me
                </label>
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); setForgotSent(true); }}
                  style={{ background: "none", border: "none", color: "var(--color-primary)", fontSize: "var(--text-sm)", fontWeight: "var(--font-medium)", cursor: "pointer", textDecoration: "underline" }}
                >
                  {forgotSent ? "Reset link sent ✓" : "Forgot password?"}
                </button>
              </div>
              <button className="btn btn-primary btn-block btn-lg" type="submit">
                Sign In as {accountType === "shelter" ? "Shelter/Organization" : "User"}
              </button>
            </form>
            <div className="divider">or</div>
            <button 
              className="btn btn-ghost btn-block btn-lg" 
              onClick={() => { login({ name: "Guest", email: "guest@petadopt.np", accountType }); navigate("/dashboard"); }}
            >
              Continue with Google
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}