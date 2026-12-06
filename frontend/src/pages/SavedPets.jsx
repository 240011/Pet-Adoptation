import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useApp } from "../context/AppContext.jsx";
import { petImgFallback } from "../petImages.js";
import DashboardLayout from "../components/DashboardLayout.jsx";

export default function SavedPets() {
  const { savedIds, toggleSaved } = useApp();
  const [allPets, setAllPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getPets({ species: "Dog" }), api.getPets({ species: "Cat" })])
      .then(([dogs, cats]) => setAllPets([...dogs.pets, ...cats.pets]))
      .catch(() => setAllPets([]))
      .finally(() => setLoading(false));
  }, []);

  const saved = allPets.filter(p => savedIds.includes(p.id));

  return (
    <DashboardLayout>
      <header style={{ marginBottom: "var(--space-6)" }}>
        <h2>Saved Pets</h2>
        <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Your favorite pets, all in one place.</p>
      </header>

      {loading ? (
        <div className="pet-grid" role="list">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="pet-card" style={{ pointerEvents: "none" }}>
              <div className="img-wrap">
                <div className="loading-skeleton" style={{ width: "100%", height: "100%" }} />
              </div>
              <div className="body" style={{ padding: "var(--space-5)" }}>
                <div className="loading-skeleton" style={{ width: "70%", height: 24, marginBottom: "var(--space-2)" }} />
                <div className="loading-skeleton" style={{ width: "50%", height: 16 }} />
              </div>
            </div>
          ))}
        </div>
      ) : !loading && saved.length === 0 ? (
        <div className="empty-state">
          <h3>No saved pets yet</h3>
          <p>Tap the heart on any pet's photo to save it here.</p>
          <Link className="btn btn-primary" to="/find">Find a Pet</Link>
        </div>
      ) : (
        <div className="pet-grid" role="list">
          {saved.map(pet => (
            <article className="pet-card" key={pet.id}>
              <Link to={`/pets/${pet.id}`} aria-label={`View ${pet.name}'s profile`}>
                <div className="img-wrap">
                  <img src={pet.images[0]} onError={petImgFallback(pet.species)} alt={pet.name} />
                </div>
              </Link>
              <div className="body">
                <div className="name-row"><h4>{pet.name}</h4><span className="meta">{pet.location}</span></div>
                <div className="meta">{pet.breed} · {pet.age} · {pet.gender}</div>
                <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
                  <Link className="btn btn-ghost btn-sm" style={{ flex: 1 }} to={`/pets/${pet.id}`}>View Profile</Link>
                  <button className="btn btn-ghost btn-sm" onClick={() => toggleSaved(pet.id)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}