import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const navItemClass = ({ isActive }) => (isActive ? "active" : "");

export default function DashboardLayout({ children }) {
  const { user } = useApp();
  const isShelter = user?.accountType === "shelter";

  return (
    <div className="dash-shell">
      <aside className="dash-side" aria-label="Dashboard navigation">
        <div className="dash-brand">PetAdopt Nepal</div>
        <nav>
          {isShelter ? (
            <>
              <NavLink to="/dashboard" className={navItemClass} end>
                Shelter Dashboard
              </NavLink>
              <NavLink to="/manage-pets" className={navItemClass}>
                Manage Pets
              </NavLink>
              <NavLink to="/shelter-applications" className={navItemClass}>
                Applications Received
              </NavLink>
              <NavLink to="/messages" className={navItemClass}>
                Messages
              </NavLink>
              <NavLink to="/profile" className={navItemClass}>
                Profile
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/dashboard" className={navItemClass} end>
                Dashboard
              </NavLink>
              <NavLink to="/saved" className={navItemClass}>
                Saved Pets
              </NavLink>
              <NavLink to="/applications" className={navItemClass}>
                My Applications
              </NavLink>
              <NavLink to="/messages" className={navItemClass}>
                Messages
              </NavLink>
              <NavLink to="/profile" className={navItemClass}>
                Profile
              </NavLink>
            </>
          )}
        </nav>
      </aside>
      <main className="dash-main" role="main">
        {children}
      </main>
    </div>
  );
}