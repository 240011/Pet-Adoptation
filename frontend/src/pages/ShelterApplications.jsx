import React, { useEffect, useState } from "react";
import { api } from "../api.js";
import { petImgFallback } from "../petImages.js";
import DashboardLayout from "../components/DashboardLayout.jsx";

const STATUSES = ["Pending", "Under Review", "Meeting", "Approved", "Completed", "Rejected"];

const STATUS_BADGE = {
  Pending: "badge-warning",
  "Under Review": "badge-info",
  Meeting: "badge-info",
  Approved: "badge-success",
  Completed: "badge-primary",
  Rejected: "badge-error"
};

export default function ShelterApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getApplications()
      .then(data => setApplications(data.applications))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  function updateStatus(id, status) {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, status } : app));
  }

  return (
    <DashboardLayout>
      <header style={{ marginBottom: "var(--space-6)" }}>
        <h2>Applications Received</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Review and manage adoption applications.</p>
      </header>

      {loading ? (
        <div role="list" aria-label="Applications">
          {[1, 2, 3].map(i => (
            <article key={i} className="dash-panel" style={{ marginBottom: "var(--space-4)" }}>
              <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", marginBottom: "var(--space-4)" }}>
                <div className="loading-skeleton" style={{ width: 56, height: 56, borderRadius: "var(--radius-lg)" }} />
                <div style={{ flex: 1 }}>
                  <div className="loading-skeleton" style={{ width: "60%", height: 20, marginBottom: "var(--space-2)" }} />
                  <div className="loading-skeleton" style={{ width: "40%", height: 14 }} />
                </div>
              </div>
              <div className="loading-skeleton" style={{ width: "100%", height: 40 }} />
            </article>
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>When someone applies to adopt your pets, they'll appear here.</p>
        </div>
      ) : (
        <div role="list" aria-label="Received applications">
          {applications.map(app => (
            <article className="dash-panel" key={app.id} style={{ marginBottom: "var(--space-4)" }} role="listitem">
              <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", marginBottom: "var(--space-3)", flexWrap: "wrap" }}>
                {app.pet && (
                  <img 
                    src={app.pet.images[0]} 
                    onError={petImgFallback(app.pet.species)} 
                    alt={app.pet.name} 
                    style={{ width: 56, height: 56, borderRadius: "var(--radius-lg)", objectFit: "cover" }} 
                  />
                )}
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: "var(--font-semibold)", fontSize: "var(--text-base)" }}>{app.applicantName}</div>
                  <div style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                    {app.applicantEmail} · {app.applicantPhone || "No phone"}
                  </div>
                  <div style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                    Applied for {app.pet ? app.pet.name : "a pet"} · {new Date(app.submittedAt).toLocaleDateString()}
                  </div>
                </div>
                <span className={`badge ${STATUS_BADGE[app.status] || "badge-neutral"}`}>{app.status}</span>
              </div>
              {app.message && (
                <div style={{ background: "var(--color-cream-100)", padding: "var(--space-4)", borderRadius: "var(--radius-lg)", marginBottom: "var(--space-4)" }}>
                  <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--font-semibold)", marginBottom: "var(--space-2)" }}>Message from applicant</div>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--color-charcoal)" }}>{app.message}</p>
                </div>
              )}
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                {STATUSES.map(s => (
                  <button 
                    key={s} 
                    className={`btn btn-ghost btn-sm${app.status === s ? " btn-primary" : ""}`}
                    onClick={() => updateStatus(app.id, s)}
                    aria-pressed={app.status === s}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}