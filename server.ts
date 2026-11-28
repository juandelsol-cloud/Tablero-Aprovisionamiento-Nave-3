import express from "express";
import path from "path";
import https from "https";
import { createServer as createViteServer } from "vite";

const driveId = "1u58AhRYz0cUPxYlbH3U3eyQov1mlPszE";
const driveUrl = `https://drive.google.com/uc?export=download&id=${driveId}`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.get("/api/colas", async (req, res) => {
    try {
      const response = await fetch(driveUrl);
      if (!response.ok) {
         return res.status(response.status).send(`Failed to fetch file: ${response.statusText}`);
      }
      const data = await response.text();
      
      // If it returned an HTML page instead of CSV, it's the Google Drive login page (not public)
      if (data.includes('<!DOCTYPE html>') || data.includes('<!doctype html>')) {
        return res.status(403).send("Authentication required: El archivo de Google Drive requiere inicio de sesión. No es accesible públicamente.");
      }
      
      res.header("Content-Type", "text/csv");
      res.send(data);
    } catch(err) {
      console.error("Error fetching CSV:", err);
      res.status(500).send("Error fetching data");
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
