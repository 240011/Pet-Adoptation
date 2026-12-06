import { Router } from "express";
import pets from "../data/pets.js";

const router = Router();

// GET /api/pets?species=Dog&location=Kathmandu&size=Medium&q=buddy
router.get("/", (req, res) => {
  const { species, location, size, q } = req.query;
  let results = pets;

  if (species) results = results.filter(p => p.species.toLowerCase() === species.toLowerCase());
  if (location) results = results.filter(p => p.location.toLowerCase() === location.toLowerCase());
  if (size) results = results.filter(p => p.size.toLowerCase() === size.toLowerCase());
  if (q) {
    const query = q.toLowerCase();
    results = results.filter(
      p => p.name.toLowerCase().includes(query) || p.breed.toLowerCase().includes(query)
    );
  }

  res.json({ count: results.length, pets: results });
});

// POST /api/pets
router.post("/", (req, res) => {
  const {
    name,
    species,
    breed,
    age,
    gender,
    size,
    location,
    tags = [],
    about,
    health = { vaccinated: false, dewormed: false, spayedNeutered: false, notes: "" },
    home = { apartmentFriendly: true, goodWithChildren: true, goodWithOtherPets: true },
    shelterId = "kathmandu-animal-rescue",
    images
  } = req.body || {};

  if (!name || !species || !breed) {
    return res.status(400).json({ error: "name, species, and breed are required" });
  }

  const newPet = {
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString().slice(-6),
    name,
    species,
    breed,
    age: age || "",
    gender: gender || "",
    size: size || "Medium",
    location: location || "Kathmandu",
    tags: Array.isArray(tags) ? tags : [],
    about: about || "",
    health,
    home,
    shelterId,
    images: Array.isArray(images) && images.length > 0 ? images : [
      species === "Cat"
        ? "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900&h=700&fit=crop&auto=format"
        : "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=900&h=700&fit=crop&auto=format"
    ]
  };

  pets.push(newPet);
  res.status(201).json(newPet);
});

// DELETE /api/pets/:id
router.delete("/:id", (req, res) => {
  const idx = pets.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Pet not found" });
  pets.splice(idx, 1);
  res.json({ success: true });
});

// GET /api/pets/:id
router.get("/:id", (req, res) => {
  const pet = pets.find(p => p.id === req.params.id);
  if (!pet) return res.status(404).json({ error: "Pet not found" });
  res.json(pet);
});

export default router;
