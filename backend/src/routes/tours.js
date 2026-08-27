import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: "immunity-walk",
        title: "Immunity Walk",
        description: "A guided sequence of plants associated with resilience and immunity."
      },
      {
        id: "digestive-trail",
        title: "Digestive Harmony Trail",
        description: "A thematic tour around digestive comfort and cooling support."
      }
    ]
  });
});

export default router;
