import React, { useEffect, useState } from "react";
import { api } from "../api.js";
import { useApp } from "../context/AppContext.jsx";
import { petImgFallback } from "../petImages.js";
import DashboardLayout from "../components/DashboardLayout.jsx";

const emptyForm = {
  name: "", species: "Dog", breed: "", age: "", gender: "Male", size: "Medium", location: "Kathmandu",
  tags: "", about: "", vaccinated: false, dewormed: false, spayedNeutered: false, healthNotes: "",
  apartmentFriendly: true, goodWithChildren: true, goodWithOtherPets: true
};

export default function ManagePets() {
  const { user } = useApp();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function loadPets() {
    setLoading(true);
    api.getPets().then(data => setPets(data.pets)).catch(() => setPets([])).finally(() => setLoading(false));
  }

  useEffect(() => { loadPets(); }, []);

  function update(field, value) { setForm(f => ({ ...f, [field]: value })); }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.breed) { setError("Name and breed are required."); return; }
    setError(""); setSubmitting(true);
    try {
      const pet = await api.createPet({
        name: form.name, species: form.species, breed: form.breed, age: form.age, gender: form.gender, size: form.size,
        location: form.location, tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
        about: form.about,
        health: { vaccinated: form.vaccinated, dewormed: form.dewormed, spayedNeutered: form.spayedNeutered, notes: form.healthNotes },
        home: { apartmentFriendly: form.apartmentFriendly, goodWithChildren: form.goodWithChildren, goodWithOtherPets: form.goodWithOtherPets },
        shelterId: user?.shelterId || "kathmandu-animal-rescue"
      });
      setPets(prev => [pet, ...prev]);
      setForm(emptyForm);
      setShowForm(false);
    } catch (err) {
      setError(err.message || "Failed to add pet.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Remove this pet listing?")) return;
    try {
      await api.deletePet(id);
      setPets(prev => prev.filter(p => p.id !== id));
    } catch {}
  }

  return (
    <DashboardLayout>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-6)", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <div>
          <h2>Manage Pets</h2>
          <p style={{ color: "var(--color-stone)", marginTop: "var(--space-1)" }}>List and manage pets from {user?.name || "your shelter"}.</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(v => !v); setError(""); }}>
          {showForm ? "Cancel" : "Add New Pet"}
        </button>
      </header>

      {showForm && (
        <section className="dash-panel" style={{ marginBottom: "var(--space-6)" }} aria-labelledby="add-pet-title">
          <h3 id="add-pet-title" style={{ fontSize: "var(--text-lg)", marginBottom: "var(--space-5)" }}>Add New Pet</h3>
          <form onSubmit={handleSubmit}>
            {error && <div className="form-error" style={{ marginBottom: "var(--space-4)" }}>{error}</div>}
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", marginTop: "var(--space-4)" }}>
              <div className="form-field">
                <label htmlFor="pet-name" className="form-label">Pet Name *</label>
                <input id="pet-name" value={form.name} onChange={e => update("name", e.target.value)} placeholder="e.g., Buddy" className="form-input" required />
              </div>
              <div className="form-field">
                <label htmlFor="pet-breed" className="form-label">Breed *</label>
                <input id="pet-breed" value={form.breed} onChange={e => update("breed", e.target.value)} placeholder="e.g., Mixed Breed" className="form-input" required />
              </div>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "var(--space-4)" }}>
              <div className="form-field">
                <label htmlFor="pet-species" className="form-label">Species</label>
                <select id="pet-species" value={form.species} onChange={e => update("species", e.target.value)} className="form-select">
                  <option>Dog</option>
                  <option>Cat</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="pet-age" className="form-label">Age</label>
                <input id="pet-age" value={form.age} onChange={e => update("age", e.target.value)} placeholder="e.g., 2 yrs" className="form-input" />
              </div>
              <div className="form-field">
                <label htmlFor="pet-gender" className="form-label">Gender</label>
                <select id="pet-gender" value={form.gender} onChange={e => update("gender", e.target.value)} className="form-select">
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "var(--space-4)" }}>
              <div className="form-field">
                <label htmlFor="pet-size" className="form-label">Size</label>
                <select id="pet-size" value={form.size} onChange={e => update("size", e.target.value)} className="form-select">
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="pet-location" className="form-label">Location</label>
                <select id="pet-location" value={form.location} onChange={e => update("location", e.target.value)} className="form-select">
                  <option>Kathmandu</option>
                  <option>Lalitpur</option>
                  <option>Bhaktapur</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="pet-tags" className="form-label">Tags (comma separated)</label>
                <input id="pet-tags" value={form.tags} onChange={e => update("tags", e.target.value)} placeholder="Friendly, Vaccinated" className="form-input" />
              </div>
            </div>
            
            <div className="form-field">
              <label htmlFor="pet-about" className="form-label">About</label>
              <textarea id="pet-about" rows={3} value={form.about} onChange={e => update("about", e.target.value)} placeholder="Tell us about this pet..." className="form-textarea" />
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)", marginTop: "var(--space-4)" }}>
              <fieldset>
                <legend style={{ fontWeight: "var(--font-semibold)", marginBottom: "var(--space-3)" }}>Health</legend>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <input type="checkbox" checked={form.vaccinated} onChange={e => update("vaccinated", e.target.checked)} /> Vaccinated
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <input type="checkbox" checked={form.dewormed} onChange={e => update("dewormed", e.target.checked)} /> Dewormed
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <input type="checkbox" checked={form.spayedNeutered} onChange={e => update("spayedNeutered", e.target.checked)} /> Spayed/Neutered
                </label>
                <input style={{ marginTop: "var(--space-3)" }} value={form.healthNotes} onChange={e => update("healthNotes", e.target.value)} placeholder="Health notes" className="form-input" />
              </fieldset>
              <fieldset>
                <legend style={{ fontWeight: "var(--font-semibold)", marginBottom: "var(--space-3)" }}>Home Suitability</legend>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <input type="checkbox" checked={form.apartmentFriendly} onChange={e => update("apartmentFriendly", e.target.checked)} /> Apartment friendly
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <input type="checkbox" checked={form.goodWithChildren} onChange={e => update("goodWithChildren", e.target.checked)} /> Good with children
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <input type="checkbox" checked={form.goodWithOtherPets} onChange={e => update("goodWithOtherPets", e.target.checked)} /> Good with other pets
                </label>
              </fieldset>
            </div>
            
            <button className="btn btn-primary" style={{ marginTop: "var(--space-5)" }} type="submit" disabled={submitting}>
              {submitting ? "Adding..." : "Add Pet"}
            </button>
          </form>
        </section>
      )}

      {!loading && pets.length === 0 && !showForm && (
        <div className="empty-state">
          <h3>No pets listed</h3>
          <p>Add your first pet to start receiving applications.</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>Add New Pet</button>
        </div>
      )}

      <section aria-labelledby="pets-list-title">
        <h3 id="pets-list-title" style={{ display: "none" }}>Your Pets</h3>
        <div className="pet-grid" role="list">
          {pets.map(pet => (
            <article className="pet-card" key={pet.id} role="listitem">
              <div className="img-wrap">
                <img src={pet.images[0]} onError={petImgFallback(pet.species)} alt={pet.name} />
              </div>
              <div className="body">
                <div className="name-row"><h4>{pet.name}</h4><span className="meta">{pet.location}</span></div>
                <div className="meta">{pet.breed} · {pet.age} · {pet.gender}</div>
                <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
                  <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={handleDelete.bind(null, pet.id)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}