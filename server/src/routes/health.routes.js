import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StoreRater API is running successfully.",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default router;
