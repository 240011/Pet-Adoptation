import React, { useState } from "react";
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

export default function Stories() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      {/* FEATURED STORY - Z-Pattern: Visual left, content right */}
      <section className="section" style={{ paddingTop: "var(--space-10)" }} aria-labelledby="featured-story-title">
        <div className="wrap">
          <div className="story-block" role="region" aria-labelledby="featured-story-title">
            <img src={dogPhoto(700, 700, 13)} onError={petImgFallback("Dog")} alt="Max with his family" />
            <div className="story-text">
              <h3 id="featured-story-title">From Rescue to Family</h3>
              <div className="story-meta">Max · Kathmandu · Adopted March 2026</div>
              <blockquote className="quote">
                "After months of waiting, Max finally found a family who gave him the loving home he
                deserved. He now spends his afternoons in the garden and sleeps at the foot of our bed
                every night."
              </blockquote>
              <div className="story-meta" style={{ marginTop: "var(--space-4)" }}>— The Shrestha Family</div>
            </div>
          </div>
        </div>
      </section>

      {/* MINI STORIES - Grid layout */}
      <section className="section" aria-labelledby="transformations-title">
        <div className="wrap">
          <div className="section-header">
            <h2 id="transformations-title">Heartwarming Transformations</h2>
          </div>
          <div className="story-grid-alt" role="list">
            <article className="mini-story" role="listitem">
              <div className="imgs">
                <img src={catPhoto(300, 260, 4)} onError={petImgFallback("Cat")} alt="Coco before adoption" />
                <img src={catPhoto(300, 260, 5)} onError={petImgFallback("Cat")} alt="Coco after adoption" />
              </div>
              <div className="body">
                <h4>Coco's Second Chance</h4>
                <p className="meta" style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", margin: "var(--space-2) 0" }}>Lalitpur · Adopted January 2026</p>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-charcoal)" }}>
                  Found malnourished near Patan Durbar Square, Coco now lives comfortably with a young
                  couple who work from home.
                </p>
              </div>
            </article>
            <article className="mini-story" role="listitem">
              <div className="imgs">
                <img src={dogPhoto(300, 260, 14)} onError={petImgFallback("Dog")} alt="Tashi before adoption" />
                <img src={dogPhoto(300, 260, 0)} onError={petImgFallback("Dog")} alt="Tashi after adoption" />
              </div>
              <div className="body">
                <h4>Tashi's Transformation</h4>
                <p className="meta" style={{ color: "var(--color-stone)", fontSize: "var(--text-sm)", margin: "var(--space-2) 0" }}>Bhaktapur · Adopted November 2025</p>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-charcoal)" }}>
                  Rescued in poor health, Tashi spent three months in foster care before joining a
                  family with two children in Bhaktapur.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ALL STORIES - Masonry grid */}
      <section className="section" style={{ backgroundColor: "var(--color-cream-100)" }} aria-labelledby="more-stories-title">
        <div className="wrap">
          <div className="section-header">
            <div>
              <h2 id="more-stories-title">More happy endings</h2>
              <p style={{ color: "var(--color-stone)", marginTop: "var(--space-2)" }}>Click on any story to see the full journey</p>
            </div>
          </div>
          <div className="masonry" role="list">
            {HAPPY_ENDINGS.map(story => (
              <article 
                className="m-item" 
                key={story.id} 
                onClick={() => setSelected(story)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(story); }}}
                tabIndex={0}
                role="listitem"
                aria-label={`Read ${story.name}'s adoption story`}
              >
                <img src={story.img} onError={petImgFallback(story.species)} alt={`${story.name}, adopted ${story.adopted}`} />
                <div className="cap">{story.name}, adopted {story.adopted} · {story.location}</div>
              </article>
            ))}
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