import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import multer from "multer";
import { db, users, uploadedImages } from "./src/db/index.ts";
import { eq } from "drizzle-orm";
import { requireAuth, AuthRequest } from "./src/db/auth-middleware.ts";

const app = express();
const PORT = 3000;

// Ensure public/uploads directory exists
const uploadDir = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Serve uploaded files statically under /uploads
app.use("/uploads", express.static(uploadDir));

// Parse JSON request bodies
app.use(express.json());

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Sync User Auth & Role Synchronization
app.post("/api/auth/sync", requireAuth, async (req: AuthRequest, res) => {
  try {
    const decodedToken = req.user;
    if (!decodedToken) {
      return res.status(401).json({ error: "Missing authentication token" });
    }

    const uid = decodedToken.uid;
    const email = decodedToken.email || "";

    // The user 'anshsureshsingh07@gmail.com' is automatically designated as admin
    const isAdmin = email.toLowerCase() === "anshsureshsingh07@gmail.com";
    const role = isAdmin ? "admin" : "user";

    // Upsert the user profile in PostgreSQL
    const result = await db.insert(users)
      .values({
        uid,
        email,
        role,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          role,
        },
      })
      .returning();

    res.json({ status: "success", user: result[0] });
  } catch (error: any) {
    console.error("Auth sync error:", error);
    res.status(500).json({ error: error.message || "Internal server error during auth sync" });
  }
});

// Get currently logged-in user profile
app.get("/api/auth/me", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const result = await db.select().from(users).where(eq(users.uid, req.user.uid)).limit(1);
    if (result.length === 0) {
      // Sync on the fly if user is logged in but not in table
      const email = req.user.email || "";
      const isAdmin = email.toLowerCase() === "anshsureshsingh07@gmail.com";
      const role = isAdmin ? "admin" : "user";
      const newUser = await db.insert(users)
        .values({
          uid: req.user.uid,
          email,
          role,
        })
        .returning();
      return res.json(newUser[0]);
    }
    res.json(result[0]);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Multer disk storage config for saving files with original names + timestamps
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});
const upload = multer({ storage });

// Admin-only Image Upload Endpoint
app.post("/api/admin/images", requireAuth, upload.single("image"), async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Check if the user is an admin
    const email = req.user.email || "";
    const isSuperAdmin = email.toLowerCase() === "anshsureshsingh07@gmail.com";
    
    // Check role in DB
    const userResult = await db.select().from(users).where(eq(users.uid, req.user.uid)).limit(1);
    const userRole = userResult[0]?.role;

    if (!isSuperAdmin && userRole !== "admin") {
      return res.status(403).json({ error: "Access Denied: Admin privileges required." });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No image file provided" });
    }

    const bucketName = (req.body.bucketName || "default-image-bucket").trim();
    const fileName = (req.body.fileName || req.file.originalname).trim();
    const imageUrl = `/uploads/${req.file.filename}`;

    // Record the upload in our PostgreSQL SQL table
    const result = await db.insert(uploadedImages)
      .values({
        imageUrl,
        bucketName,
        fileName,
        uploadedByUid: req.user.uid,
      })
      .returning();

    res.json({
      status: "success",
      image: result[0],
    });
  } catch (error: any) {
    console.error("Image upload error:", error);
    res.status(500).json({ error: error.message || "Failed to upload image" });
  }
});

// GET all uploaded images (accessible to everyone, or admins only - user says "admin only with upload image feature everywhere with bucket name")
app.get("/api/images", async (req, res) => {
  try {
    const images = await db.select().from(uploadedImages);
    res.json(images);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Path to the active cover configuration
const activeCoverFile = path.join(uploadDir, "active_cover.json");

// GET active book cover URL
app.get("/api/book-cover", (req, res) => {
  try {
    if (fs.existsSync(activeCoverFile)) {
      const data = fs.readFileSync(activeCoverFile, "utf-8");
      const config = JSON.parse(data);
      return res.json({ coverUrl: config.coverUrl });
    }
  } catch (error) {
    console.error("Error reading active cover config:", error);
  }
  // Default fallback cover URL
  res.json({ coverUrl: "/src/assets/images/book_cover_throne_1783516461905.jpg" });
});

// POST to update the active book cover URL (Admin Only)
app.post("/api/admin/book-cover", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const email = req.user.email || "";
    const isSuperAdmin = email.toLowerCase() === "anshsureshsingh07@gmail.com";
    
    const userResult = await db.select().from(users).where(eq(users.uid, req.user.uid)).limit(1);
    const userRole = userResult[0]?.role;

    if (!isSuperAdmin && userRole !== "admin") {
      return res.status(403).json({ error: "Access Denied: Admin privileges required." });
    }

    const { coverUrl } = req.body;
    if (!coverUrl) {
      return res.status(400).json({ error: "coverUrl is required" });
    }

    fs.writeFileSync(activeCoverFile, JSON.stringify({ coverUrl }, null, 2), "utf-8");
    res.json({ status: "success", coverUrl });
  } catch (error: any) {
    console.error("Error updating active cover config:", error);
    res.status(500).json({ error: error.message || "Failed to update active book cover" });
  }
});

// Setup Vite Dev Server / Static SPA delivery
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
