import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useApp } from "../context/AppContext.jsx";
import { petImgFallback } from "../petImages.js";
import DashboardLayout from "../components/DashboardLayout.jsx";

export default function Dashboard() {
  const { user, savedIds } = useApp();
  const navigate = useNavigate();
  const [savedPets, setSavedPets] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [applications, setApplications] = useState([]);

  const isShelter = user?.accountType === "shelter";

  useEffect(() => {
    if (isShelter) {
      api.getPets().then(data => {
        setRecommended(data.pets.slice(0, 6));
      }).catch(() => setRecommended([]));
      api.getApplications().then(data => setApplications(data.applications)).catch(() => setApplications([]));
      return;
    }
    Promise.all([api.getPets({ species: "Dog" }), api.getPets({ species: "Cat" })]).then(([dogs, cats]) => {
      const all = [...dogs.pets, ...cats.pets];
      setSavedPets(all.filter(p => savedIds.includes(p.id)));
      setRecommended(all.filter(p => !savedIds.includes(p.id)).slice(0, 3));
    });
    api.getApplications().then(data => setApplications(data.applications)).catch(() => setApplications([]));
  }, [savedIds, isShelter]);

  const activeApplication = applications[applications.length - 1];
  const STEPS = ["Pending", "Under Review", "Meeting", "Approved", "Completed"];
  const stepIndex = activeApplication ? Math.max(0, STEPS.indexOf(activeApplication.status)) : -1;

  if (isShelter) {
    return (
      <DashboardLayout>
        <header style={{ marginBottom: "var(--space-8)" }}>
          <h2>Shelter Dashboard</h2>
          <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Manage your listings, applications, and messages.</p>
        </header>

        {/* STATS ROW - F-Pattern: Top area for key metrics */}
        <div className="stat-row" role="region" aria-label="Key metrics">
          <article className="stat-card" onClick={() => navigate("/manage-pets")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/manage-pets")} aria-label="Manage pets">
            <div className="value">{recommended.length}</div>
            <div className="label">Pets Listed</div>
          </article>
          <article className="stat-card" onClick={() => navigate("/shelter-applications")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/shelter-applications")} aria-label="View applications">
            <div className="value">{applications.length}</div>
            <div className="label">Applications Received</div>
          </article>
          <article className="stat-card" onClick={() => navigate("/messages")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/messages")} aria-label="View messages">
            <div className="value">3</div>
            <div className="label">New Messages</div>
          </article>
          <article className="stat-card" onClick={() => navigate("/profile")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/profile")} aria-label="View profile">
            <div className="value">✓</div>
            <div className="label">Verified Shelter</div>
          </article>
        </div>

        {/* YOUR PETS PANEL */}
        <section className="dash-panel" aria-labelledby="your-pets-title">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-4)" }}>
            <h4 id="your-pets-title">Your Pets</h4>
            <button className="btn btn-primary btn-sm" onClick={() => navigate("/manage-pets")}>Manage Pets</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-4)" }}>
            {recommended.slice(0, 3).map(pet => (
              <article key={pet.id} style={{ cursor: "pointer" }} onClick={() => navigate(`/pets/${pet.id}`)} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate(`/pets/${pet.id}`)}>
                <img src={pet.images[0]} onError={petImgFallback(pet.species)} style={{ borderRadius: "var(--radius-lg)", height: 90, objectFit: "cover", width: "100%" }} alt={pet.name} />
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--font-semibold)", marginTop: "var(--space-2)" }}>{pet.name}</div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>{pet.species} · {pet.location}</div>
              </article>
            ))}
            {recommended.length === 0 && (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "var(--space-8)", color: "var(--color-stone)" }}>
                <p>No pets listed yet.</p>
                <button className="btn btn-primary btn-sm" style={{ marginTop: "var(--space-3)" }} onClick={() => navigate("/manage-pets")}>Add Your First Pet</button>
              </div>
            )}
          </div>
        </section>

        {/* RECENT APPLICATIONS PANEL */}
        <section className="dash-panel" aria-labelledby="recent-apps-title">
          <h4 id="recent-apps-title">Recent Applications</h4>
          {applications.length === 0 && <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)" }}>No applications yet.</p>}
          {applications.slice(-3).reverse().map(app => (
            <article key={app.id} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", padding: "var(--space-3) 0", borderBottom: "1px solid var(--color-cream-200)" }}>
              {app.pet && <img src={app.pet.images[0]} onError={petImgFallback(app.pet.species)} style={{ width: 48, height: 48, borderRadius: "var(--radius-lg)", objectFit: "cover" }} alt={app.pet.name} />}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "var(--font-semibold)", fontSize: "var(--text-sm)" }}>{app.applicantName}</div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-stone)" }}>Applied for {app.pet ? app.pet.name : "a pet"} · {app.status}</div>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate("/shelter-applications")}>Review</button>
            </article>
          ))}
        </section>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <header style={{ marginBottom: "var(--space-8)" }}>
        <h2>Welcome back, {user?.name?.split(" ")[0] || "friend"}</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Here's where things stand with your adoption journey.</p>
      </header>

      {/* STATS ROW - Key metrics at top (F-Pattern) */}
      <div className="stat-row" role="region" aria-label="Key metrics">
        <article className="stat-card" onClick={() => navigate("/saved")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/saved")} aria-label="View saved pets">
          <div className="value">{savedPets.length}</div>
          <div className="label">Saved Pets</div>
        </article>
        <article className="stat-card" onClick={() => navigate("/applications")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/applications")} aria-label="View applications">
          <div className="value">{applications.length}</div>
          <div className="label">Applications</div>
        </article>
        <article className="stat-card" onClick={() => navigate("/messages")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/messages")} aria-label="View messages">
          <div className="value">2</div>
          <div className="label">New Messages</div>
        </article>
        <article className="stat-card" onClick={() => navigate("/profile")} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate("/profile")} aria-label="View profile">
          <div className="value">{user ? "96%" : "—"}</div>
          <div className="label">Profile Complete</div>
        </article>
      </div>

      {/* ADOPTION PROGRESS - Visual timeline */}
      {activeApplication && (
        <section className="dash-panel" aria-labelledby="progress-title">
          <h4 id="progress-title">
            Adoption progress — {activeApplication.pet ? activeApplication.pet.name : "your application"}
          </h4>
          <div className="timeline" role="list" aria-label="Adoption steps">
            {STEPS.map((step, i) => (
              <div className={`tl-step${i < stepIndex ? " done" : ""}${i === stepIndex ? " current" : ""}`} key={step} role="listitem" aria-current={i === stepIndex ? "step" : undefined}>
                <div className="circle">{i < stepIndex ? "✓" : i + 1}</div>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TWO-COLUMN LAYOUT - Recommended + Saved */}
      <div className="dash-two">
        <section className="dash-panel" aria-labelledby="recommended-title">
          <h4 id="recommended-title">Recommended for you</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "var(--space-4)" }}>
            {recommended.map(pet => (
              <article key={pet.id} style={{ cursor: "pointer" }} onClick={() => navigate(`/pets/${pet.id}`)} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate(`/pets/${pet.id}`)}>
                <img src={pet.images[0]} onError={petImgFallback(pet.species)} style={{ borderRadius: "var(--radius-lg)", height: 90, objectFit: "cover", width: "100%" }} alt={pet.name} />
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--font-semibold)", marginTop: "var(--space-2)" }}>{pet.name}</div>
              </article>
            ))}
            {recommended.length === 0 && (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "var(--space-8)", color: "var(--color-stone)" }}>
                <p>No recommendations yet. Save some pets to get personalized suggestions!</p>
              </div>
            )}
          </div>
        </section>

        <section className="dash-panel" aria-labelledby="saved-title">
          <h4 id="saved-title">Saved pets</h4>
          {savedPets.length === 0 && <p style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)" }}>Nothing saved yet.</p>}
          {savedPets.map(pet => (
            <article className="saved-mini" key={pet.id} style={{ cursor: "pointer" }} onClick={() => navigate(`/pets/${pet.id}`)} tabIndex={0} role="button" onKeyDown={e => e.key === 'Enter' && navigate(`/pets/${pet.id}`)}>
              <img src={pet.images[0]} onError={petImgFallback(pet.species)} alt={pet.name} />
              <div>
                <div style={{ fontWeight: "var(--font-semibold)", fontSize: "var(--text-sm)" }}>{pet.name}</div>
                <div style={{ color: "var(--color-stone)", fontSize: "var(--text-xs)" }}>{pet.location}</div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </DashboardLayout>
  );
}