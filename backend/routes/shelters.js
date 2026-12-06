import { Router } from "express";
import shelters from "../data/shelters.js";
import pets from "../data/pets.js";

const router = Router();

// GET /api/shelters
router.get("/", (req, res) => {
  res.json({ count: shelters.length, shelters });
});

// GET /api/shelters/:id  (includes its pets)
router.get("/:id", (req, res) => {
  const shelter = shelters.find(s => s.id === req.params.id);
  if (!shelter) return res.status(404).json({ error: "Shelter not found" });
  const shelterPets = pets.filter(p => p.shelterId === shelter.id);
  res.json({ ...shelter, pets: shelterPets });
});

export default router;
