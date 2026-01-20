import { Router } from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const router = Router();

const DOCS_DIR = path.join(process.cwd(), "/docs");

// Ensure storage directory exists
fs.mkdirSync(DOCS_DIR, { recursive: true });

/**
 * POST /api/docs
 */
router.post("/", (req, res) => {
  const id = crypto.randomBytes(6).toString("hex");
  const doc = { id, createdAt: new Date().toISOString(), ...req.body };

  const filePath = path.join(DOCS_DIR, `${id}.json`);
  fs.writeFileSync(filePath, JSON.stringify(doc, null, 2), "utf-8");

  res.status(201).json({
    message: "Document Store Successfully",
    id: id,
  });
});

/**
 * GET /api/docs/:id
 */

router.get("/:id", (req, res) => {
  const filePath = path.join(DOCS_DIR, `${req.params.id}.json`);

  // Fix: proper existence check + better error handling
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Document not found" });
  }

  const data = fs.readFileSync(filePath, "utf-8");
  res.json(JSON.parse(data));
});

export default router;
