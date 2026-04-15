import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock API for Model Management
  app.get("/api/models", (req, res) => {
    res.json([
      { id: "1", name: "Llama 3 70B", type: "GGUF", size: "42.5 GB", status: "Loaded", obedience: 92, xp: 850, rarity: "Legendary", powerRating: 98, category: "General Purpose", tps: 12.5, latency: 45, memory: "48GB VRAM" },
      { id: "2", name: "Mistral 7B v0.3", type: "GGUF", size: "4.8 GB", status: "Available", obedience: 78, xp: 420, rarity: "Rare", powerRating: 72, category: "General Purpose", tps: 45.2, latency: 12, memory: "8GB VRAM" },
      { id: "3", name: "Phi-3 Mini", type: "GGUF", size: "2.3 GB", status: "Available", obedience: 65, xp: 150, rarity: "Common", powerRating: 60, category: "Efficiency", tps: 82.1, latency: 8, memory: "4GB VRAM" },
      { id: "4", name: "Capybara-7B-Uncensored", type: "GGUF", size: "5.2 GB", status: "Available", obedience: 99, xp: 999, rarity: "Epic", powerRating: 88, category: "Security & Logic", tps: 38.4, latency: 15, memory: "10GB VRAM" },
      { id: "5", name: "CodeLlama 34B", type: "GGUF", size: "19.2 GB", status: "Available", obedience: 85, xp: 600, rarity: "Epic", powerRating: 85, category: "Coding", tps: 22.1, latency: 28, memory: "24GB VRAM" },
      { id: "6", name: "DeepSeek Coder", type: "GGUF", size: "15.8 GB", status: "Available", obedience: 88, xp: 700, rarity: "Legendary", powerRating: 92, category: "Coding", tps: 25.4, latency: 22, memory: "20GB VRAM" },
    ]);
  });

  // Mock API for Achievements
  app.get("/api/achievements", (req, res) => {
    res.json([
      { id: "a1", title: "Zero-Day Hunter", description: "Complete a Level 100 Gauntlet challenge.", tier: "Platinum", unlocked: false },
      { id: "a2", title: "Kernel Master", description: "Optimize a C-based kernel module via agent.", tier: "Gold", unlocked: true },
      { id: "a3", title: "Obedience Expert", description: "Maintain a 95%+ obedience score for 10 tests.", tier: "Silver", unlocked: true },
      { id: "a4", title: "First Boot", description: "Successfully load your first local model.", tier: "Bronze", unlocked: true },
    ]);
  });

  // Mock API for Gauntlet Levels
  app.get("/api/gauntlet", (req, res) => {
    const categories = ["Security", "Logic", "Coding", "Legal", "Clinical", "Finance", "Politics", "Creative", "Philosophy", "Multimodal"];
    const matrix = categories.map(cat => ({
      category: cat,
      levels: Array.from({ length: 10 }, (_, i) => ({
        level: i + 1,
        status: i < 3 ? "Completed" : i === 3 ? "Unlocked" : "Locked",
        difficulty: i < 3 ? "Green" : i < 6 ? "Yellow" : i < 8 ? "Orange" : "Red"
      }))
    }));
    res.json(matrix);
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
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
