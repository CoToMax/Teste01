import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMemeSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/memes", async (req, res) => {
    try {
      const { search } = req.query;
      
      if (search && typeof search === "string") {
        const memes = await storage.searchMemes(search);
        return res.json(memes);
      }
      
      const memes = await storage.getAllMemes();
      res.json(memes);
    } catch (error) {
      console.error("Error fetching memes:", error);
      res.status(500).json({ error: "Failed to fetch memes" });
    }
  });

  app.get("/api/memes/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid meme ID" });
      }

      const meme = await storage.getMemeById(id);
      if (!meme) {
        return res.status(404).json({ error: "Meme not found" });
      }

      res.json(meme);
    } catch (error) {
      console.error("Error fetching meme:", error);
      res.status(500).json({ error: "Failed to fetch meme" });
    }
  });

  app.post("/api/memes", async (req, res) => {
    try {
      const validatedData = insertMemeSchema.parse(req.body);
      const meme = await storage.createMeme(validatedData);
      res.status(201).json(meme);
    } catch (error) {
      console.error("Error creating meme:", error);
      res.status(400).json({ error: "Invalid meme data" });
    }
  });

  return httpServer;
}
