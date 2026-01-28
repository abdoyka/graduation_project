// This file creates and configures the Express.js application.
// It sets up middleware, routes, health checks, and global error handling.

import express from "express";
import { expressLoader } from "./loaders/expressLoader.js";
import apiRouter from "./routes/index.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { printRoutes } from "./common/printRoutes.js";

export function createApp() {
  const app = express();

  // Load express middlewares (json, cors, etc.)
  expressLoader(app);

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.json({ ok: true, status: "healthy" });
  });

  // API routes
  // Example:
  // /api/v1/ping
  // /api/v1/auth/login
  // /api/v1/auth/register
  app.use("/api/v1", apiRouter);
  printRoutes(app);

  // Handle 404 routes
  app.use(notFound);

  // Global error handler
  app.use(errorHandler);

  return app;
}
