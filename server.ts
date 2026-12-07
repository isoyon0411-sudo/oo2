import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { handleChatRequest } from "./src/server/chatService.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.post("/api/chat", async (req, res) => {
    const result = await handleChatRequest(req.body);
    res.status(result.status).json(result.body);
  });

  app.get("/nutri-coach-vercel.zip", (_req, res) => {
    res.download(
      path.resolve(__dirname, "public", "nutri-coach-vercel.zip"),
      "nutri-coach-vercel.zip"
    );
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
