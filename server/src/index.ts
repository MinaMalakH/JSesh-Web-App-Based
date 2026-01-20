import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import glyphRouter from "../src/routes/glyphRouter.ts";
import documentRouter from "../src/routes/documentRouter.ts";

const app: Express = express();
const port = 3000;

// Enable CORS for your frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  }),
);

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/glyphs", glyphRouter);
app.use("/api/docs", documentRouter);

app.listen(port, () => {
  console.log(`⚡ Server running at http://localhost:${port}`);
  console.log(`Environment : ${process.env.NODE_ENV || "development"}`);
});
