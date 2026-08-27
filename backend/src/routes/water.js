import { Router } from "express";
import { getAdvisory, getWaterOverview } from "../services/waterQualityService.js";

const router = Router();

router.get("/overview", (_req, res) => res.json({ success: true, data: getWaterOverview() }));
router.post("/advisory", async (req, res) => {
  const advisory = await getAdvisory(String(req.body?.question || ""));
  res.json({ success: true, data: advisory });
});

export default router;
