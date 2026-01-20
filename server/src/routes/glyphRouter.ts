import { Router } from "express";
import fs from "fs";
import path from "path";

const glyphsDir = path.join(process.cwd(), "/Glyphs");

const router = Router();

/**
 * GET /api/glyphs?query=&limit=
 */
router.get("/", (req, res) => {
  const query = ((req.query.query as string) || "").toLowerCase(); // 'A25' --> 'a25'
  const limit = Number(req.query.limit) || 50;

  const glyphs = fs
    .readdirSync(glyphsDir)
    .filter((f) => f.endsWith(".svg"))
    .map((f) => ({
      id: f.replace(".svg", ""),
      filename: f,
    }))
    .filter((g) => g.id.toLowerCase().includes(query))
    .slice(0, limit);

  res.json({
    glyphs,
    total: glyphs.length,
  });
});
/**
 * GET /api/glyphs/:id.svg
 */

router.get("/:id.svg", (req, res) => {
  const filePath = path.join(glyphsDir, `${req.params.id}.svg`);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "Glyph not found" });
  }

  res.setHeader("Content-Type", "image/svg+xml");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");

  res.sendFile(filePath);
});
export default router;
