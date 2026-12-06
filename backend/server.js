import express from "express";
import cors from "cors";
import petsRouter from "./routes/pets.js";
import sheltersRouter from "./routes/shelters.js";
import applicationsRouter from "./routes/applications.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "petadopt-nepal-api" });
});

app.use("/api/pets", petsRouter);
app.use("/api/shelters", sheltersRouter);
app.use("/api/applications", applicationsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`PetAdopt Nepal API running on http://localhost:${PORT}`);
});
