import { Router } from "express";
import { plantSeed } from "../data/plants.js";

const router = Router();

router.get("/", (req, res) => {
  const { q = "", system, use, region } = req.query;
  const query = String(q).toLowerCase();

  const filtered = plantSeed.filter((plant) => {
    const searchable = [
      plant.name,
      plant.botanical_name,
      plant.region,
      plant.description,
      ...plant.system,
      ...plant.uses
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query)
      && (!system || plant.system.includes(system))
      && (!use || plant.uses.includes(use))
      && (!region || plant.region === region);
  });

  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

router.get("/filters", (_req, res) => {
  const systems = [...new Set(plantSeed.flatMap((plant) => plant.system))];
  const uses = [...new Set(plantSeed.flatMap((plant) => plant.uses))];
  const regions = [...new Set(plantSeed.map((plant) => plant.region))];

  res.json({
    success: true,
    data: { systems, uses, regions }
  });
});

export default router;
