import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api.js";
import PetCard from "../components/PetCard.jsx";
import { dogPhoto, catPhoto, petImgFallback } from "../petImages.js";

const HAPPY_ENDINGS = [
  {
    id: 1,
    name: "Bahadur",
    species: "Dog",
    location: "Lalitpur",
    adopted: "2025",
    img: dogPhoto(800, 600, 1),
    story: "Bahadur was a shy senior dog who had spent years on the streets. After being brought to Lalitpur Street Paws, he slowly learned to trust again. A kind-hearted couple adopted him and gave him the warm bed and loving care he deserved in his golden years. Now he spends his days sunbathing in the garden, surrounded by love."
  },
  {
    id: 2,
    name: "Kali",
    species: "Cat",
    location: "Kathmandu",
    adopted: "2026",
    img: catPhoto(800, 600, 6),
    story: "Kali was found injured near Thamel and nursed back to health at Kathmandu Animal Rescue. Despite her tough start, her gentle nature won everyone's hearts. She was adopted by a family who adores her calm personality. Kali now rules her home from the coziest spot by the window, purring contentedly every day."
  },
  {
    id: 3,
    name: "Momo",
    species: "Cat",
    location: "Lalitpur",
    adopted: "2026",
    img: catPhoto(800, 600, 7),
    story: "This playful little kitten was rescued as part of a litter at Patan Cat Sanctuary. Full of energy and curiosity, Momo charmed a young couple looking for their first pet. Now in a loving home, she brings endless joy with her zoomies and cuddles. Her family can't imagine life without her!"
  },
  {
    id: 4,
    name: "Chutki",
    species: "Dog",
    location: "Bhaktapur",
    adopted: "2025",
    img: dogPhoto(800, 600, 3),
    story: "Small in size but big in personality, Chutki was rescued from Bhaktapur's streets. She quickly won over the volunteers with her wagging tail and friendly nature. A family with young children fell in love with her and gave her a forever home. Now Chutki is living her best life with her new siblings, full of play, treats, and endless love."
  },
  {
    id: 5,
    name: "Max",
    species: "Dog",
    location: "Kathmandu",
    adopted: "2026",
    img: dogPhoto(800, 600, 13),
    story: "After months in rescue care, Max found his forever home with The Shrestha Family. He now enjoys daily walks, garden time, and snuggles at the foot of their bed. His tail never stops wagging, and he's brought so much joy to his new family. It's a perfect match made in heaven!"
  },
  {
    id: 6,
    name: "Coco",
    species: "Cat",
    location: "Lalitpur",
    adopted: "2026",
    img: catPhoto(800, 600, 4),
    story: "Found malnourished near Patan Durbar Square, Coco was given a second chance at life. With proper care and nutrition, she blossomed into a beautiful, affectionate cat. A young couple who work from home adopted her and give her all the attention she deserves. Coco now lives a life of comfort, love, and endless chin scratches."
  }
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [species, setSpecies] = useState("Dog");
  const [location, setLocation] = useState("Kathmandu");
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.getPets().then(data => setFeatured(data.pets.slice(0, 4))).catch(() => setFeatured([]));
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams({ species, location });
    navigate(`/find?${params.toString()}`);
  }

  return (
    <div>
      {/* HERO SECTION - Z-Pattern: Logo top-left, Navigation top-right, Headline center, CTA bottom-right */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            <span className="eyebrow">Nepal's home for rescue adoption</span>
            <h1 id="hero-title">Find Your New<br />Best Friend</h1>
            <p className="sub">
              Give a loving dog or cat a second chance at a happy home — meet verified shelters and
              rescues across Kathmandu, Lalitpur and Bhaktapur.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary btn-lg" to="/find">Find a Pet</Link>
              <Link className="btn btn-ghost btn-lg" to="/stories">How Adoption Works</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="blob">
              <img src={dogPhoto(900, 900, 5)} onError={petImgFallback("Dog")} alt="Happy rescued dog" />
            </div>
            <div className="float-card fc1"><div className="num">1,200+</div><small>Pets Adopted</small></div>
            <div className="float-card fc2"><div className="num">64</div><small>Verified Shelters</small></div>
            <div className="float-card fc3"><div className="num">✓</div><small>Responsible Adoption</small></div>
          </div>
        </div>
      </section>

      {/* SEARCH PANEL - Prominent search with good visual hierarchy */}
      <div className="wrap">
        <form className="search-panel" onSubmit={handleSearch} role="search" aria-label="Pet search">
          <div className="field">
            <label htmlFor="hero-species">Looking for</label>
            <select 
              id="hero-species" 
              value={species} 
              onChange={e => setSpecies(e.target.value)}
              aria-label="Pet species"
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="hero-location">Location</label>
            <select 
              id="hero-location" 
              value={location} 
              onChange={e => setLocation(e.target.value)}
              aria-label="Location"
            >
              <option>Kathmandu</option>
              <option>Lalitpur</option>
              <option>Bhaktapur</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="hero-breed">Breed</label>
            <select id="hero-breed" disabled aria-label="Breed (coming soon)">
              <option>Any breed</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="hero-age">Age</label>
            <select id="hero-age" disabled aria-label="Age (coming soon)">
              <option>Any age</option>
            </select>
          </div>
          <button className="btn btn-primary btn-lg" type="submit">Search Pets</button>
        </form>
      </div>

      {/* BROWSE BY TYPE - Visual cards with clear CTAs */}
      <section className="section" aria-labelledby="browse-title">
        <div className="wrap">
          <div className="section-header" style={{ marginBottom: "var(--space-6)" }}>
            <h2 id="browse-title">Browse by Type</h2>
          </div>
          <div className="type-split">
            <article className="type-panel">
              <img src={dogPhoto(700, 900, 6)} onError={petImgFallback("Dog")} alt="Dogs waiting for adoption" />
              <div className="content">
                <h3>Find a Dog</h3>
                <p>Meet dogs of every size and temperament waiting for a loving home.</p>
                <Link className="btn btn-accent" to="/find?species=Dog">Browse Dogs</Link>
              </div>
            </article>
            <article className="type-panel">
              <img src={catPhoto(700, 900, 0)} onError={petImgFallback("Cat")} alt="Cats waiting for adoption" />
              <div className="content">
                <h3>Find a Cat</h3>
                <p>Discover cats and kittens looking for their forever family.</p>
                <Link className="btn btn-accent" to="/find?species=Cat">Browse Cats</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FEATURED PETS - Clear section heading with view all link */}
      <section className="section" aria-labelledby="featured-title">
        <div className="wrap">
          <div className="section-header">
            <h2 id="featured-title">Meet pets looking for a home</h2>
            <Link className="btn btn-ghost btn-sm" to="/find">View all pets</Link>
          </div>
          <div className="pet-grid" role="list">
            {featured.map(pet => (
              <PetCard key={pet.id} pet={pet} />
            ))}
            {featured.length === 0 && (
              <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
                <h3>No pets available right now</h3>
                <p>Check back soon — new pets are added daily.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES - Masonry layout with modal */}
      <section className="section" style={{ backgroundColor: "var(--color-cream-100)" }} aria-labelledby="stories-title">
        <div className="wrap">
          <div className="section-header">
            <div>
              <h2 id="stories-title">Every rescue has a story</h2>
              <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Click on any story to see the full happy ending</p>
            </div>
            <Link className="btn btn-ghost btn-sm" to="/stories">View all stories</Link>
          </div>
          <div className="masonry" role="list">
            {HAPPY_ENDINGS.slice(0, 6).map(story => (
              <article 
                className="m-item" 
                key={story.id} 
                onClick={() => setSelected(story)}
                role="listitem"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(story); }}}
                aria-label={`Read ${story.name}'s adoption story`}
              >
                <img src={story.img} onError={petImgFallback(story.species)} alt={`${story.name}, adopted ${story.adopted}`} />
                <div className="cap">{story.name}, adopted {story.adopted} · {story.location}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - 3-step process with clear visual hierarchy */}
      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-header">
            <h2 id="how-title">How adoption works</h2>
          </div>
          <div className="steps-row">
            <article className="step-card">
              <div className="step-number">01</div>
              <h3>Discover</h3>
              <p>Browse verified dogs and cats from shelters near you, or take our matching quiz.</p>
            </article>
            <article className="step-card">
              <div className="step-number">02</div>
              <h3>Apply</h3>
              <p>Submit a short adoption application so the shelter can learn about your home.</p>
            </article>
            <article className="step-card">
              <div className="step-number">03</div>
              <h3>Adopt</h3>
              <p>Meet your match, complete the home check, and bring your new companion home.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FINAL CTA - Z-Pattern: Headline, supporting text, primary CTA */}
      <section className="section" aria-labelledby="cta-title">
        <div className="wrap">
          <div className="final-cta">
            <img src={dogPhoto(1400, 700, 12)} onError={petImgFallback("Dog")} alt="Happy adopted dog" />
            <div className="cta-text">
              <h2 id="cta-title">Every pet deserves a loving home</h2>
              <p>Your next best friend may already be waiting for you in a shelter nearby.</p>
              <div className="actions">
                <Link className="btn btn-accent btn-lg" to="/find">Find a Pet</Link>
                <Link className="btn btn-light btn-lg" to="/find">Start Adopting</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY MODAL */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-labelledby="story-modal-title">
          <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 600, width: "90%" }}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close story">×</button>
            <img
              src={selected.img}
              onError={petImgFallback(selected.species)}
              alt={selected.name}
              style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: "var(--radius-lg)", marginBottom: "var(--space-5)" }}
            />
            <h3 id="story-modal-title" style={{ fontSize: "var(--text-2xl)", marginBottom: "var(--space-2)" }}>{selected.name}'s Happy Ending</h3>
            <div style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", marginBottom: "var(--space-4)" }}>
              {selected.species} · {selected.location} · Adopted {selected.adopted}
            </div>
            <p style={{ color: "var(--color-charcoal)", lineHeight: "var(--leading-relaxed)", fontSize: "var(--text-base)" }}>{selected.story}</p>
            <div style={{ marginTop: "var(--space-5)", padding: "var(--space-4)", background: "var(--color-cream-100)", borderRadius: "var(--radius-lg)", textAlign: "center" }}>
              <div style={{ fontWeight: "var(--font-semibold)", color: "var(--color-primary)" }}>Forever Home Achieved</div>
              <div style={{ fontSize: "var(--text-sm)", color: "var(--color-stone)", marginTop: "var(--space-1)" }}>Every pet deserves this happiness</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}