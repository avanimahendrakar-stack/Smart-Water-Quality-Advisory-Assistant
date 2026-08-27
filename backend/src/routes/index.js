import { Router } from "express";
import plantRoutes from "./plants.js";
import tourRoutes from "./tours.js";
import waterRoutes from "./water.js";

const router = Router();

router.use("/plants", plantRoutes);
router.use("/tours", tourRoutes);
router.use("/water", waterRoutes);

router.get("/health", (_req, res) => {
  res.json({ success: true, message: "Vana Jyoti API is running." });
});

export default router;
