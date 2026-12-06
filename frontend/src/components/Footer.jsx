import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span className="brand-mark" aria-hidden="true">🐾</span>
              PetAdopt Nepal
            </div>
            <p className="footer-description">
              Helping dogs and cats across Nepal find safe, loving, permanent homes.
            </p>
          </div>
          <nav aria-label="For Adopters">
            <h5>For Adopters</h5>
            <Link to="/find">Find a Pet</Link>
            <Link to="/stories">Adoption Guide</Link>
            <Link to="/saved">Saved Pets</Link>
            <Link to="/applications">My Applications</Link>
          </nav>
          <nav aria-label="For Shelters">
            <h5>For Shelters</h5>
            <Link to="/manage-pets">List a Pet</Link>
            <Link to="/dashboard">Shelter Dashboard</Link>
            <Link to="/shelter-applications">Applications</Link>
          </nav>
          <nav aria-label="Company">
            <h5>Company</h5>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 PetAdopt Nepal. All rights reserved.</span>
          <span>Kathmandu · Lalitpur · Bhaktapur</span>
        </div>
      </div>
    </footer>
  );
}