import { Router } from "express";
import authRoutes from "./auth.routes.js";
console.log("✅ routes/index.js loaded");

const router = Router();

// test endpoint
router.get("/ping", (req, res) => {
  res.json({ ok: true, message: "pong" });
});

// auth endpoints
router.use("/auth", authRoutes);

export default router;
