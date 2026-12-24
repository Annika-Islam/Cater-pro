import "dotenv/config";
import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { connectDB } from "./config/db.js";
import { initAuth } from "./config/auth.js";
import { demoCategories, demoPackages, demoReviews, queryDemoPackages } from "./demo-data.js";

import publicRoutes from "./routes/publicRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import managerRoutes from "./routes/managerRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;
const DEMO_MODE = process.env.DEMO_MODE !== "false";

const allowedOrigins = new Set([
  process.env.CLIENT_URL || "http://localhost:3000",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  ...(process.env.ADDITIONAL_ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked origin: ${origin}`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "CaterPro API Server",
    status: "operational",
    mode: DEMO_MODE ? "demo" : "production",
    message: DEMO_MODE
      ? "CaterPro is in demo mode. The frontend uses browser-local demo data; no database or payment keys are needed."
      : "CaterPro API is operational.",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "ok",
    mode: DEMO_MODE ? "demo" : "production",
  });
});

if (DEMO_MODE) {
  // Public catalogue endpoints remain fully queryable without external credentials.
  // Account-specific writes, authentication and payments are provided by the browser demo adapter.
  app.get("/api/categories", (req, res) => {
    res.json({ success: true, data: demoCategories });
  });

  app.get("/api/packages/featured", (req, res) => {
    const requested = Number.parseInt(req.query.limit, 10) || 6;
    const limit = Math.min(12, Math.max(1, requested));
    const data = demoPackages.filter((pkg) => pkg.isFeatured && pkg.isVisible && pkg.isAvailable).slice(0, limit);
    res.json({ success: true, data });
  });

  app.get("/api/packages", (req, res) => {
    try {
      res.json({ success: true, ...queryDemoPackages(req.query) });
    } catch (err) {
      res.status(err.status || 400).json({ success: false, message: err.message || "Invalid catalogue query." });
    }
  });

  app.get("/api/packages/:id", (req, res) => {
    const pkg = demoPackages.find((item) => item._id === req.params.id && !item.isDeleted);
    if (!pkg) {
      return res.status(404).json({ success: false, message: "Catering package not found." });
    }
    return res.json({ success: true, data: pkg });
  });

  app.get("/api/reviews/public", (req, res) => {
    res.json({ success: true, data: demoReviews });
  });

  app.use("/api", (req, res) => {
    res.status(503).json({
      success: false,
      demo: true,
      message: "This account-specific API requires the optional MongoDB-backed production configuration. The public catalogue endpoints are available in Demo Mode.",
    });
  });

  app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
  });
} else {
  // Real service mode is opt-in. The default deployment is keyless demo mode.
  let initPromise = null;
  async function ensureReady() {
    if (!initPromise) {
      initPromise = (async () => {
        const { client, db } = await connectDB();
        const auth = initAuth(db, client);
        return { db, auth };
      })();
    }
    return initPromise;
  }

  app.use(async (req, res, next) => {
    try {
      const { auth } = await ensureReady();
      req.auth = auth;
      next();
    } catch (err) {
      res.status(500).json({
        success: false,
        message: "Server initialization failed.",
        error: err.message,
      });
    }
  });

  // Mount Better Auth handler before express.json().
  app.all("/api/auth/*", (req, res) => toNodeHandler(req.auth)(req, res));
  app.use(express.json({ limit: "2mb" }));

  app.use("/api", publicRoutes);
  app.use("/api/profile", profileRoutes);
  app.use("/api", customerRoutes);
  app.use("/api/manager", managerRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/payments", paymentRoutes);
  app.use("/api/analytics", analyticsRoutes);
  app.use("/api/ai", aiRoutes);
  app.use("/api/wishlist", wishlistRoutes);
  app.use("/api/emails", notificationRoutes);

  app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
  });

  app.use((err, req, res, next) => {
    console.error("Unhandled Error:", err);
    res.status(err.status || 500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  });
}

if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`CaterPro Server running on http://localhost:${PORT} (mode: ${DEMO_MODE ? "demo" : "production"})`);
  });
}

export default app;
