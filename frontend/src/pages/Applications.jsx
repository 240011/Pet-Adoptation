import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { petImgFallback } from "../petImages.js";
import DashboardLayout from "../components/DashboardLayout.jsx";

const STEPS = ["Pending", "Under Review", "Meeting", "Approved", "Completed"];
const STATUS_INDEX = {
  Pending: 0,
  "Under Review": 1,
  Meeting: 2,
  Approved: 3,
  Completed: 4,
  Rejected: -1
};

const STATUS_BADGE = {
  Pending: "badge-warning",
  "Under Review": "badge-info",
  Meeting: "badge-info",
  Approved: "badge-success",
  Completed: "badge-primary",
  Rejected: "badge-error"
};

export default function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getApplications()
      .then(data => setApplications(data.applications))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <header style={{ marginBottom: "var(--space-6)" }}>
        <h2>My Applications</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Track the status of your adoption applications.</p>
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
          <p>Once you apply to adopt a pet, you can track its status here.</p>
          <Link className="btn btn-primary" to="/find">Find a Pet</Link>
        </div>
      ) : (
        <div role="list" aria-label="Applications">
          {applications.map(app => {
            const stepIndex = STATUS_INDEX[app.status] ?? 0;
            const badgeClass = STATUS_BADGE[app.status] || "badge-neutral";
            return (
              <article className="dash-panel" key={app.id} style={{ marginBottom: "var(--space-4)" }} role="listitem">
                <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", marginBottom: "var(--space-4)", flexWrap: "wrap" }}>
                  {app.pet && (
                    <img 
                      src={app.pet.images[0]} 
                      onError={petImgFallback(app.pet.species)} 
                      alt={app.pet.name} 
                      style={{ width: 56, height: 56, borderRadius: "var(--radius-lg)", objectFit: "cover" }} 
                    />
                  )}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: "var(--font-semibold)", fontSize: "var(--text-base)" }}>
                      Application for {app.pet ? app.pet.name : "a pet"}
                    </div>
                    <div style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginTop: "var(--space-1)" }}>
                      Submitted {new Date(app.submittedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`badge ${badgeClass}`} style={{ marginLeft: "auto" }}>{app.status}</span>
                </div>
                {stepIndex >= 0 && (
                  <div className="timeline" role="list" aria-label={`Application progress for ${app.pet ? app.pet.name : "your application"}`}>
                    {STEPS.map((step, i) => (
                      <div className={`tl-step${i < stepIndex ? " done" : ""}${i === stepIndex ? " current" : ""}`} key={step} role="listitem" aria-current={i === stepIndex ? "step" : undefined}>
                        <div className="circle">{i < stepIndex ? "✓" : i + 1}</div>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}