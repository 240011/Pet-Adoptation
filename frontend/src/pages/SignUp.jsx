import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { dogPhoto, petImgFallback } from "../petImages.js";

export default function SignUp() {
  const { login } = useApp();
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("adopter");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [signUpError, setSignUpError] = useState("");

  function handleSignUp(e) {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setSignUpError("Please fill in your name, email, and password.");
      return;
    }
    if (password !== confirmPassword) {
      setSignUpError("Passwords don't match.");
      return;
    }
    if (!agreed) {
      setSignUpError("Please agree to the Terms and Adoption Policy.");
      return;
    }
    setSignUpError("");
    login({ name: fullName, email, accountType });
    navigate("/dashboard");
  }

  return (
    <div>
      {/* Z-PATTERN: Left side - Brand/Visual, Right side - Form */}
      <div className="auth-split">
        <aside className="auth-art" aria-hidden="true">
          <img src={dogPhoto(800, 900, 7)} onError={petImgFallback("Dog")} alt="Dog and cat together" />
          <div className="overlay" />
          <div className="overlay-text">
            <h3>Join PetAdopt Nepal</h3>
            <p>Find or rehome a pet with trusted shelters across Nepal.</p>
          </div>
        </aside>
        <main className="auth-form">
          <div className="inner">
            <header style={{ marginBottom: "var(--space-6)" }}>
              <h2>Create an Account</h2>
              <p className="subtitle">
                Already have an account? <Link to="/login" style={{ color: "var(--color-primary)", fontWeight: "var(--font-semibold)", textDecoration: "underline", textUnderlineOffset: "2px" }}>Sign in</Link>
              </p>
            </header>
            <form onSubmit={handleSignUp} style={{ marginTop: "var(--space-6)" }}>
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

              {signUpError && <div className="form-error" style={{ marginBottom: "var(--space-4)" }}>{signUpError}</div>}

              <div className="form-field">
                <label htmlFor="signup-name" className="form-label">{accountType === "shelter" ? "Organization Name" : "Full name"}</label>
                <input 
                  id="signup-name"
                  type="text" 
                  className="form-input"
                  placeholder={accountType === "shelter" ? "Kathmandu Animal Rescue" : "Anjali Rai"} 
                  value={fullName} 
                  onChange={e => setFullName(e.target.value)} 
                  autoComplete={accountType === "shelter" ? "organization" : "name"}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="signup-email" className="form-label">Email</label>
                <input 
                  id="signup-email"
                  type="email" 
                  className="form-input"
                  placeholder="you@example.com" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  autoComplete="email"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="signup-password" className="form-label">Password</label>
                <input 
                  id="signup-password"
                  type="password" 
                  className="form-input"
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  autoComplete="new-password"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="signup-confirm" className="form-label">Confirm password</label>
                <input 
                  id="signup-confirm"
                  type="password" 
                  className="form-input"
                  value={confirmPassword} 
                  onChange={e => setConfirmPassword(e.target.value)} 
                  autoComplete="new-password"
                  required
                />
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--color-stone)", marginBottom: "var(--space-5)" }}>
                <input 
                  type="checkbox" 
                  checked={agreed} 
                  onChange={e => setAgreed(e.target.checked)} 
                  required
                />
                I agree to the Terms and Adoption Policy
              </label>
              <button className="btn btn-primary btn-block btn-lg" type="submit">
                Create {accountType === "shelter" ? "Shelter" : "User"} Account
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}