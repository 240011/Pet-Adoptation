import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useApp();

  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <nav className="topnav" role="navigation" aria-label="Main navigation">
      <div className="wrap">
        <NavLink to="/" className="brand" aria-label="PetAdopt Nepal Home">
          <div className="brand-mark" aria-hidden="true">🐾</div>
          PetAdopt Nepal
        </NavLink>
        <div 
          className={`nav-links${open ? " open" : ""}`} 
          id="navlinks"
          role="menubar"
        >
          <NavLink 
            to="/" 
            className={linkClass} 
            end 
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            Home
          </NavLink>
          <NavLink 
            to="/find" 
            className={linkClass} 
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            Find a Pet
          </NavLink>
          <NavLink 
            to="/shelters" 
            className={linkClass} 
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            Shelters
          </NavLink>
          <NavLink 
            to="/stories" 
            className={linkClass} 
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            Success Stories
          </NavLink>
          <NavLink 
            to="/dashboard" 
            className={linkClass} 
            onClick={() => setOpen(false)}
            role="menuitem"
          >
            Dashboard
          </NavLink>
          {!user && (
            <NavLink 
              to="/login" 
              className={linkClass} 
              onClick={() => setOpen(false)}
              role="menuitem"
            >
              Sign In
            </NavLink>
          )}
          {user && (
            <NavLink 
              to="/profile" 
              className={linkClass} 
              onClick={() => setOpen(false)}
              role="menuitem"
            >
              Profile
            </NavLink>
          )}
        </div>
        <div className="nav-actions">
          {user ? (
            <NavLink to="/profile" className="btn btn-ghost btn-sm">
              Hi, {user.name.split(" ")[0]}
            </NavLink>
          ) : (
            <NavLink to="/login" className="btn btn-ghost btn-sm">
              Sign In
            </NavLink>
          )}
          <NavLink to="/find" className="btn btn-accent btn-sm">
            Adopt a Pet
          </NavLink>
          <button 
            className="hamburger" 
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-controls="navlinks"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}