import { Router } from "express";
import applications from "../data/applications.js";
import pets from "../data/pets.js";

const router = Router();

// GET /api/applications
router.get("/", (req, res) => {
  const withPets = applications.map(app => ({
    ...app,
    pet: pets.find(p => p.id === app.petId) || null
  }));
  res.json({ count: withPets.length, applications: withPets });
});

// POST /api/applications
router.post("/", (req, res) => {
  const { petId, applicantName, applicantEmail, applicantPhone, message } = req.body || {};

  if (!petId || !applicantName || !applicantEmail) {
    return res.status(400).json({ error: "petId, applicantName, and applicantEmail are required" });
  }

  const pet = pets.find(p => p.id === petId);
  if (!pet) return res.status(404).json({ error: "Pet not found" });

  const newApplication = {
    id: `app-${String(applications.length + 1).padStart(3, "0")}`,
    petId,
    applicantName,
    applicantEmail,
    applicantPhone: applicantPhone || "",
    message: message || "",
    status: "Pending",
    submittedAt: new Date().toISOString()
  };

  applications.push(newApplication);
  res.status(201).json({ ...newApplication, pet });
});

export default router;
