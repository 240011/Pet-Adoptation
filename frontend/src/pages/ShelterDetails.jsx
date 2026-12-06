import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import PetCard from "../components/PetCard.jsx";
import { petImgFallback } from "../petImages.js";

export default function ShelterDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shelter, setShelter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getShelter(id).then(data => {
      setShelter(data);
      setLoading(false);
    }).catch(() => {
      setShelter(null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div>
        <div className="shelter-cover-banner">
          <div className="loading-skeleton" style={{ width: "100%", height: "100%" }} />
        </div>
        <div className="wrap" style={{ paddingTop: "var(--space-8)" }}>
          <div className="loading-skeleton" style={{ width: 100, height: 100, borderRadius: "var(--radius-xl)", marginBottom: "var(--space-4)" }} />
          <div className="loading-skeleton" style={{ width: "40%", height: 36, marginBottom: "var(--space-2)" }} />
          <div className="loading-skeleton" style={{ width: "20%", height: 20 }} />
        </div>
      </div>
    );
  }

  if (!shelter) {
    return (
      <div className="wrap" style={{ padding: "var(--space-16) 0", textAlign: "center" }}>
        <h2>Shelter not found</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-3)" }}>The shelter you're looking for doesn't exist or has been removed.</p>
        <Link className="btn btn-primary" style={{ marginTop: "var(--space-5)" }} to="/shelters">Browse Shelters</Link>
      </div>
    );
  }

  return (
    <div>
      {/* HERO BANNER - Z-Pattern: Visual at top */}
      <div className="shelter-cover-banner">
        <img 
          src={shelter.coverImage || `https://images.unsplash.com/photo-1551717743-49959800b1f6?w=1200&h=300&fit=crop&auto=format`} 
          onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/1200x300/EDE6D6/123C36?text=${encodeURIComponent(shelter.name)}&font=montserrat`; }} 
          alt={shelter.name} 
        />
      </div>
      
      <div className="wrap">
        {/* SHELTER HEADER - Logo, name, location, primary action */}
        <div className="shelter-profile-head">
          <img 
            className="shelter-profile-logo" 
            src={shelter.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(shelter.name)}&background=123C36&color=fff&size=160`} 
            onError={(e) => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(shelter.name)}&background=123C36&color=fff&size=160`; }} 
            alt="" 
            aria-hidden="true"
          />
          <div style={{ flex: 1 }}>
            <h1>{shelter.name}</h1>
            <div style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>
              {shelter.location} 
              {shelter.verified && <span className="badge badge-success" style={{ marginLeft: "var(--space-2)" }}>✓ Verified</span>}
            </div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/messages?shelter=${shelter.id}`)}
          >
            Contact Shelter
          </button>
        </div>

        {/* DESCRIPTION */}
        <p style={{ color: "var(--color-charcoal)", maxWidth: 640, marginTop: "var(--space-5)", fontSize: "var(--text-base)", lineHeight: "var(--leading-relaxed)" }}>{shelter.description}</p>

        {/* STATS ROW - F-Pattern: Key metrics */}
        <div className="stat-row" style={{ marginTop: "var(--space-8)" }} role="region" aria-label="Shelter statistics">
          <article className="stat-card">
            <div className="value">{shelter.dogsAvailable}</div>
            <div className="label">Available Dogs</div>
          </article>
          <article className="stat-card">
            <div className="value">{shelter.catsAvailable}</div>
            <div className="label">Available Cats</div>
          </article>
          <article className="stat-card">
            <div className="value">{shelter.successfulAdoptions}</div>
            <div className="label">Successful Adoptions</div>
          </article>
        </div>

        {/* PETS AT THIS SHELTER */}
        <div className="section-header" style={{ marginTop: "var(--space-12)" }}>
          <h2>Pets at {shelter.name}</h2>
        </div>
        {shelter.pets.length === 0 ? (
          <div className="empty-state">
            <h3>No pets listed right now</h3>
            <p>Check back soon — this shelter updates its listings regularly.</p>
          </div>
        ) : (
          <div className="pet-grid" style={{ paddingBottom: "var(--space-10)" }} role="list">
            {shelter.pets.map(pet => <PetCard key={pet.id} pet={pet} />)}
          </div>
        )}
      </div>
    </div>
  );
}