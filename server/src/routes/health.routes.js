
import { Router } from "express";
import pool from "../config/database.js";

const router = Router();

// API liveness check
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StoreRater API is running successfully.",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Database readiness check
router.get("/database", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "Database connection is healthy.",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
