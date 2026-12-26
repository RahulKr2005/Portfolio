import express from "express";
import cors from "cors";
import helmet from "helmet";
import { config } from "./config/env.js";
import { createContactRouter } from "./routes/contact.js";

export function createApp(deps = {}) {
  const app = express();

  app.set("trust proxy", 1);
  app.use(helmet());

  const allowedOrigins = config.clientOrigin
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
          return callback(null, true);
        }
        return callback(new Error("Not allowed by CORS"));
      },
      methods: ["GET", "POST"],
    })
  );

  app.use(express.json({ limit: "16kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, status: "healthy" });
  });

  app.use("/api/contact", createContactRouter(deps));

  // Global error handler (including CORS or malformed JSON)
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err?.type === "entity.parse.failed") {
      return res.status(400).json({ success: false, message: "Invalid JSON payload." });
    }
    return res.status(500).json({
      success: false,
      message: "Something went wrong.",
    });
  });

  return app;
}
