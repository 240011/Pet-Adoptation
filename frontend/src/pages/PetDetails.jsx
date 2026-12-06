import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useApp } from "../context/AppContext.jsx";
import { petImgFallback } from "../petImages.js";
import ApplyModal from "../components/ApplyModal.jsx";

export default function PetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useApp();
  const [pet, setPet] = useState(null);
  const [shelter, setShelter] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [showApply, setShowApply] = useState(false);

  useEffect(() => {
    api.getPet(id).then(data => {
      setPet(data);
      setActiveImg(0);
      if (data.shelterId) api.getShelter(data.shelterId).then(setShelter).catch(() => setShelter(null));
    });
  }, [id]);

  if (!pet) {
    return (
      <div className="wrap" style={{ padding: "var(--space-16) 0", textAlign: "center" }}>
        <div className="loading-skeleton" style={{ width: 200, height: 200, borderRadius: "50%", margin: "0 auto var(--space-6)" }} />
        <div className="loading-skeleton" style={{ width: "60%", height: 24, margin: "0 auto var(--space-4)" }} />
        <div className="loading-skeleton" style={{ width: "40%", height: 16, margin: "0 auto" }} />
      </div>
    );
  }

  const saved = isSaved(pet.id);

  return (
    <div className="wrap pd-wrap">
      {/* LEFT COLUMN - Image Gallery */}
      <div className="pd-gallery">
        <div className="main-img">
          <img 
            src={pet.images[activeImg]} 
            onError={petImgFallback(pet.species)} 
            alt={`${pet.name} photo ${activeImg + 1}`}
          />
        </div>
        {pet.images.length > 1 && (
          <div className="pd-thumbs" role="tablist" aria-label="Pet photos">
            {pet.images.map((src, i) => (
              <button
                key={src}
                role="tab"
                aria-selected={i === activeImg}
                aria-label={`View photo ${i + 1}`}
                onClick={() => setActiveImg(i)}
                className={i === activeImg ? "active" : ""}
                style={{ border: "none", background: "none", padding: 0, cursor: "pointer" }}
              >
                <img 
                  src={src} 
                  onError={petImgFallback(pet.species)} 
                  alt={`${pet.name} thumbnail ${i + 1}`}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT COLUMN - Pet Info & Actions */}
      <div className="pd-info">
        <header>
          <h1 className="pd-name">{pet.name}</h1>
          <div className="pd-sub">{pet.gender} · {pet.age} · {pet.breed} · {pet.location}</div>
          <div className="tag-row" aria-label="Pet tags">
            {pet.tags.map(t => <span className="tag" key={t}>{t}</span>)}
          </div>
        </header>

        {/* Primary Actions - Z-Pattern: prominent CTAs */}
        <div className="pd-actions" role="group" aria-label="Primary actions">
          <button className="btn btn-primary btn-lg" onClick={() => setShowApply(true)}>
            Apply to Adopt
          </button>
          <button 
            className={`btn btn-ghost btn-lg${saved ? " btn-accent" : ""}`} 
            onClick={() => toggleSaved(pet.id)}
            aria-pressed={saved}
          >
            {saved ? "Saved ✓" : "Save Pet"}
          </button>
          {shelter && (
            <button
              className="btn btn-ghost btn-lg"
              onClick={() => navigate(`/messages?shelter=${shelter.id}&pet=${encodeURIComponent(pet.name)}`)}
            >
              Contact Shelter
            </button>
          )}
        </div>

        {/* ABOUT SECTION */}
        <section className="pd-section" aria-labelledby="about-title">
          <h4 id="about-title">About {pet.name}</h4>
          <p style={{ color: "var(--color-stone-dark)", lineHeight: "var(--leading-relaxed)" }}>{pet.about}</p>
        </section>

        {/* HEALTH INFORMATION - Structured grid for scannability */}
        <section className="pd-section" aria-labelledby="health-title">
          <h4 id="health-title">Health Information</h4>
          <div className="pd-list" role="list">
            <span role="listitem">
              <span aria-hidden="true">{pet.health.vaccinated ? "✓" : "✗"}</span>
              <span>{pet.health.vaccinated ? "Vaccinated" : "Not vaccinated"}</span>
            </span>
            <span role="listitem">
              <span aria-hidden="true">{pet.health.dewormed ? "✓" : "✗"}</span>
              <span>{pet.health.dewormed ? "Dewormed" : "Not dewormed"}</span>
            </span>
            <span role="listitem">
              <span aria-hidden="true">{pet.health.spayedNeutered ? "✓" : "✗"}</span>
              <span>{pet.health.spayedNeutered ? "Spayed/Neutered" : "Not spayed/neutered"}</span>
            </span>
            {pet.health.notes && (
              <span role="listitem" style={{ gridColumn: "1 / -1" }}>
                <strong>Notes:</strong> {pet.health.notes}
              </span>
            )}
          </div>
        </section>

        {/* HOME SUITABILITY - Clear checklist */}
        <section className="pd-section" aria-labelledby="home-title">
          <h4 id="home-title">Suitable Home</h4>
          <div className="pd-list" role="list">
            <span role="listitem">
              <span aria-hidden="true">{pet.home.apartmentFriendly ? "✓" : "✗"}</span>
              <span>{pet.home.apartmentFriendly ? "Apartment friendly" : "Not apartment friendly"}</span>
            </span>
            <span role="listitem">
              <span aria-hidden="true">{pet.home.goodWithChildren ? "✓" : "✗"}</span>
              <span>{pet.home.goodWithChildren ? "Good with children" : "Not good with children"}</span>
            </span>
            <span role="listitem">
              <span aria-hidden="true">{pet.home.goodWithOtherPets ? "✓" : "✗"}</span>
              <span>{pet.home.goodWithOtherPets ? "Good with other pets" : "Not good with other pets"}</span>
            </span>
          </div>
        </section>

        {/* SHELTER INFO - Mini card */}
        {shelter && (
          <section className="pd-section" aria-labelledby="shelter-title">
            <h4 id="shelter-title">Shelter Information</h4>
            <div className="shelter-mini">
              <img src={shelter.logo} alt="" aria-hidden="true" />
              <div className="info">
                <div>{shelter.name}</div>
                <div style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)" }}>
                  {shelter.location} 
                  {shelter.verified && <span className="badge badge-success" style={{ marginLeft: "var(--space-2)" }}>✓ Verified</span>}
                </div>
              </div>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => navigate(`/shelters/${shelter.id}`)}
              >
                View Shelter
              </button>
            </div>
          </section>
        )}

        {/* APPLY MODAL */}
        {showApply && <ApplyModal pet={pet} onClose={() => setShowApply(false)} />}
      </div>
    </div>
  );
}