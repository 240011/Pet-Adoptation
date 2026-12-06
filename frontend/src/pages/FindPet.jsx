import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api } from "../api.js";
import PetCard from "../components/PetCard.jsx";

const PAGE_SIZE = 6;
const LOCATIONS = ["Kathmandu", "Lalitpur", "Bhaktapur"];
const SIZES = ["Small", "Medium", "Large"];
const AGES = ["Puppy", "Adult", "Senior"];
const SORT_OPTIONS = ["Recommended", "Newest", "Nearest", "Recently Added"];

function ageBucket(ageStr) {
  const n = parseFloat(ageStr);
  if (/mo/.test(ageStr)) return n <= 12 ? "Puppy" : "Adult";
  if (n >= 7) return "Senior";
  return "Adult";
}

export default function FindPet() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allPets, setAllPets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [species, setSpecies] = useState(searchParams.get("species") || "Dog");
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [ageFilter, setAgeFilter] = useState("Any");
  const [sizeFilter, setSizeFilter] = useState("Any");
  const [locations, setLocations] = useState(new Set([searchParams.get("location") || "Kathmandu"]));
  const [sort, setSort] = useState("Recommended");
  const [page, setPage] = useState(1);

  // Fetch by species + search text
  useEffect(() => {
    setLoading(true);
    const params = {};
    if (species) params.species = species;
    if (q) params.q = q;
    api
      .getPets(params)
      .then(data => setAllPets(data.pets))
      .catch(() => setAllPets([]))
      .finally(() => setLoading(false));
  }, [species, q]);

  // Client-side refinement
  const filtered = useMemo(() => {
    let list = allPets.filter(p => sizeFilter === "Any" || sizeFilter === p.size);
    if (locations.size > 0) list = list.filter(p => locations.has(p.location));
    list = list.filter(p => ageFilter === "Any" || ageBucket(p.age) === ageFilter);

    const sorted = [...list];
    if (sort === "Recommended") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Newest") sorted.reverse();
    if (sort === "Nearest") sorted.sort((a, b) => a.location.localeCompare(b.location));
    if (sort === "Recently Added") sorted.sort((a, b) => b.id.localeCompare(a.id));
    return sorted;
  }, [allPets, sizeFilter, locations, ageFilter, sort]);

  useEffect(() => setPage(1), [sizeFilter, locations, ageFilter, species, q]);

  function toggleLocation(loc) {
    setLocations(prev => {
      const next = new Set(prev);
      next.has(loc) ? next.delete(loc) : next.add(loc);
      return next;
    });
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    setSearchParams({ species, ...(q ? { q } : {}) });
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const featured = page === 1 ? pageItems[0] : null;
  const rest = page === 1 ? pageItems.slice(1) : pageItems;

  return (
    <div>
      {/* PAGE HERO - Clear heading and search */}
      <header className="find-pet-hero" role="banner">
        <div className="wrap">
          <h1>Find Your Perfect Companion</h1>
          <p>Search available dogs and cats from verified shelters across Nepal.</p>
          <form className="find-pet-search" onSubmit={handleSearchSubmit} role="search">
            <input
              type="text"
              placeholder="Search by name or breed…"
              value={q}
              onChange={e => setQ(e.target.value)}
              aria-label="Search pets by name or breed"
            />
            <button className="btn btn-accent" type="submit">Search</button>
          </form>
        </div>
      </header>

      <div className="wrap find-pet-body">
        {/* SIDEBAR FILTERS - F-Pattern: Left side for navigation/filters */}
        <aside className="filter-card" aria-label="Filters">
          <div className="filter-group">
            <h4>Pet Type</h4>
            <div className="chip-row" role="group" aria-label="Pet type filter">
              <button
                className={`chip${species === "Dog" ? " selected" : ""}`}
                onClick={() => setSpecies("Dog")}
                type="button"
                aria-pressed={species === "Dog"}
              >
                Dog
              </button>
              <button
                className={`chip${species === "Cat" ? " selected" : ""}`}
                onClick={() => setSpecies("Cat")}
                type="button"
                aria-pressed={species === "Cat"}
              >
                Cat
              </button>
            </div>
          </div>
          
          <div className="filter-group">
            <h4>Age</h4>
            <div className="chip-row" role="group" aria-label="Age filter">
              {["Any", ...AGES].map(a => (
                <button
                  key={a}
                  className={`chip${ageFilter === a ? " selected" : ""}`}
                  onClick={() => setAgeFilter(a)}
                  type="button"
                  aria-pressed={ageFilter === a}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          
          <div className="filter-group">
            <h4>Size</h4>
            <div className="chip-row" role="group" aria-label="Size filter">
              {["Any", ...SIZES].map(s => (
                <button
                  key={s}
                  className={`chip${sizeFilter === s ? " selected" : ""}`}
                  onClick={() => setSizeFilter(s)}
                  type="button"
                  aria-pressed={sizeFilter === s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          
          <div className="filter-group">
            <h4>Location</h4>
            {LOCATIONS.map(loc => (
              <label className="check-row" key={loc}>
                <input 
                  type="checkbox" 
                  checked={locations.has(loc)} 
                  onChange={() => toggleLocation(loc)} 
                />
                {loc}
              </label>
            ))}
          </div>
          
          <button
            className="btn btn-ghost btn-block"
            type="button"
            onClick={() => { 
              setAgeFilter("Any"); 
              setSizeFilter("Any"); 
              setLocations(new Set(LOCATIONS)); 
            }}
          >
            Reset Filters
          </button>
        </aside>

        {/* MAIN CONTENT AREA - F-Pattern: Top for results info, then grid */}
        <main role="main">
          {/* Results Bar - Top of content area */}
          <div className="results-bar">
            <span className="count">
              {loading ? "Searching…" : `${filtered.length} pet${filtered.length === 1 ? "" : "s"} found`}
            </span>
            <label htmlFor="sort-select" style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--color-stone)" }}>
              Sort by:
              <select 
                id="sort-select"
                value={sort} 
                onChange={e => setSort(e.target.value)} 
                aria-label="Sort results"
              >
                {SORT_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
          </div>

          {/* Empty State */}
          {!loading && filtered.length === 0 && (
            <div className="empty-state">
              <h3>No pets found</h3>
              <p>Try changing your filters or search terms.</p>
            </div>
          )}

          {/* Results Grid */}
          <div className="results-list" role="list" aria-label="Available pets">
            {featured && (
              <PetCard key={featured.id} pet={featured} featured />
            )}
            {rest.map(pet => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>

          {/* Pagination - Bottom of content */}
          {filtered.length > 0 && (
            <nav className="pagination" aria-label="Pagination">
              <button 
                disabled={page === 1} 
                onClick={() => setPage(p => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button 
                  key={n} 
                  className={n === page ? "current" : ""} 
                  onClick={() => setPage(n)}
                  aria-label={`Page ${n}`}
                  aria-current={n === page ? "page" : undefined}
                >
                  {n}
                </button>
              ))}
              <button 
                disabled={page === totalPages} 
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                aria-label="Next page"
              >
                ›
              </button>
            </nav>
          )}
        </main>
      </div>
    </div>
  );
}