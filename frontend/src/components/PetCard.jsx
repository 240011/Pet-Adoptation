import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { petImgFallback } from "../petImages.js";

export default function PetCard({ pet, featured = false }) {
  const { isSaved, toggleSaved } = useApp();
  const saved = isSaved(pet.id);

  if (featured) {
    return (
      <article className="wide-card">
        <Link to={`/pets/${pet.id}`} aria-label={`View ${pet.name}'s profile`}>
          <img 
            src={pet.images?.[0]} 
            onError={(e) => { e.target.onerror = null; e.target.src = pet.species === "Cat" ? "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900&h=600&fit=crop&auto=format" : "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=900&h=600&fit=crop&auto=format"; }} 
            alt={pet.name}
          />
        </Link>
        <div className="body">
          <div className="name-row">
            <h4>{pet.name}</h4>
            <span className="meta">{pet.location}</span>
          </div>
          <div className="meta">{pet.breed} · {pet.age} · {pet.gender}</div>
          {pet.about && (
            <p className="description">{pet.about}</p>
          )}
          <div className="tag-row">
            {(pet.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}
          </div>
          <Link className="btn btn-primary" to={`/pets/${pet.id}`}>
            View Profile
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="pet-card">
      <Link to={`/pets/${pet.id}`} aria-label={`View ${pet.name}'s profile`}>
        <div className="img-wrap">
          <img 
            src={pet.images?.[0]} 
            onError={(e) => { e.target.onerror = null; e.target.src = pet.species === "Cat" ? "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop&auto=format" : "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=600&h=400&fit=crop&auto=format"; }} 
            alt={pet.name}
          />
          <button
            className={`heart${saved ? " saved" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSaved(pet.id);
            }}
            aria-label={saved ? `Remove ${pet.name} from saved pets` : `Save ${pet.name}`}
            aria-pressed={saved}
          >
            {saved ? "♥" : "♡"}
          </button>
        </div>
      </Link>
      <div className="body">
        <div className="name-row">
          <h4>{pet.name}</h4>
          <span className="meta">{pet.location}</span>
        </div>
        <div className="meta">{pet.breed} · {pet.age} · {pet.gender}</div>
        <div className="tag-row">
          {(pet.tags || []).map(tag => <span className="tag" key={tag}>{tag}</span>)}
        </div>
        <Link className="btn btn-ghost btn-block" to={`/pets/${pet.id}`}>
          View Profile
        </Link>
      </div>
    </article>
  );
}