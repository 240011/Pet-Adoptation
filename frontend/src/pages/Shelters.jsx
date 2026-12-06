import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { petImgFallback } from "../petImages.js";

export default function Shelters() {
  const [shelters, setShelters] = useState([]);
  const [locationFilter, setLocationFilter] = useState("All locations");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getShelters().then(data => {
      setShelters(data.shelters);
      setLoading(false);
    }).catch(() => {
      setShelters([]);
      setLoading(false);
    });
  }, []);

  const locations = ["All locations", ...new Set(shelters.map(s => s.location))];
  const visible = locationFilter === "All locations" ? shelters : shelters.filter(s => s.location === locationFilter);

  return (
    <div>
      <header className="section" style={{ paddingTop: "var(--space-10)" }}>
        <div className="wrap">
          <h1>Shelters & Rescue Organizations</h1>
          <p style={{ color: "var(--color-stone)", marginTop: "var(--space-3)", maxWidth: 560 }}>
            Every organization on PetAdopt Nepal is reviewed and verified before they can list pets.
          </p>
          <div className="shelter-filterbar" style={{ marginTop: "var(--space-5)" }} role="group" aria-label="Filter by location">
            {locations.map(loc => (
              <button
                key={loc}
                className={`chip${locationFilter === loc ? " selected" : ""}`}
                onClick={() => setLocationFilter(loc)}
                aria-pressed={locationFilter === loc}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {loading ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-6)" }}>
              {[1, 2, 3].map(i => (
                <div key={i} className="card" style={{ height: "300px" }}>
                  <div className="loading-skeleton" style={{ width: "100%", height: "180px", borderRadius: "var(--radius-lg) var(--radius-lg) 0 0" }} />
                  <div style={{ padding: "var(--space-5)" }}>
                    <div className="loading-skeleton" style={{ width: "60%", height: 24, marginBottom: "var(--space-3)" }} />
                    <div className="loading-skeleton" style={{ width: "40%", height: 16 }} />
                  </div>
                </div>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="empty-state">
              <h3>No shelters found</h3>
              <p>Try selecting a different location.</p>
            </div>
          ) : (
            <div className="shelter-strip" role="list">
              {visible.map(s => (
                <article className="shelter-card" key={s.id} role="listitem">
                  <div className="cover">
                    <img 
                      src={s.coverImage || `https://images.unsplash.com/photo-1551717743-49959800b1f6?w=900&h=300&fit=crop&auto=format`} 
                      onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/900x300/EDE6D6/123C36?text=${encodeURIComponent(s.name)}&font=montserrat`; }} 
                      alt={s.name} 
                    />
                    <img 
                      className="logo" 
                      src={s.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=123C36&color=fff&size=160`} 
                      onError={(e) => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=123C36&color=fff&size=160`; }} 
                      alt="" 
                      aria-hidden="true"
                    />
                  </div>
                  <div className="body">
                    <h4>{s.name}</h4>
                    <p className="meta" style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", margin: "var(--space-1) 0 var(--space-3)" }}>{s.location}</p>
                    {s.verified && <span className="badge badge-success">✓ Verified</span>}
                    <p style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginTop: "var(--space-3)" }}>
                      {s.dogsAvailable} dogs · {s.catsAvailable} cats available · {s.successfulAdoptions} successful adoptions
                    </p>
                    <Link className="btn btn-ghost btn-block" to={`/shelters/${s.id}`}>View Shelter</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}