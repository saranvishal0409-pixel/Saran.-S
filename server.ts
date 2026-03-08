import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Database
const db = new Database("tamil_math.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    grade INTEGER,
    streak INTEGER DEFAULT 0,
    coins INTEGER DEFAULT 0,
    last_login DATE
  );

  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    chapter_id TEXT,
    score INTEGER,
    total INTEGER,
    stars INTEGER,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, chapter_id),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Logging middleware
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });

  // API Routes
  app.get("/api/user", (req, res) => {
    try {
      const user = db.prepare("SELECT * FROM users LIMIT 1").get();
      res.json(user || { name: "", grade: 5, streak: 0, coins: 0 });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.post("/api/user/update", (req, res) => {
    const { name, grade } = req.body;
    try {
      const existing = db.prepare("SELECT id FROM users LIMIT 1").get() as any;
      if (existing) {
        db.prepare("UPDATE users SET name = ?, grade = ? WHERE id = ?").run(name, grade, existing.id);
      } else {
        db.prepare("INSERT INTO users (name, grade, streak, coins) VALUES (?, ?, 1, 0)").run(name, grade);
      }
      res.json({ success: true });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  app.post("/api/user/quiz-complete", (req, res) => {
    const { score, total, chapterId } = req.body;
    try {
      const user = db.prepare("SELECT * FROM users LIMIT 1").get() as any;
      if (user) {
        const earnedCoins = score * 10;
        const stars = Math.ceil((score / total) * 3);
        
        // Update user stats
        db.prepare("UPDATE users SET coins = coins + ?, streak = streak + 1 WHERE id = ?").run(earnedCoins, user.id);
        
        // Update or insert progress
        db.prepare(`
          INSERT INTO progress (user_id, chapter_id, score, total, stars) 
          VALUES (?, ?, ?, ?, ?)
          ON CONFLICT(user_id, chapter_id) DO UPDATE SET
            score = MAX(score, excluded.score),
            stars = MAX(stars, excluded.stars),
            completed_at = CURRENT_TIMESTAMP
        `).run(user.id, chapterId, score, total, stars);
      }
      res.json({ success: true });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: "Failed to record quiz completion" });
    }
  });

  app.get("/api/progress", (req, res) => {
    try {
      const user = db.prepare("SELECT id FROM users LIMIT 1").get() as any;
      if (user) {
        const progress = db.prepare("SELECT * FROM progress WHERE user_id = ?").all(user.id);
        res.json(progress);
      } else {
        res.json([]);
      }
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  // Vite middleware
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    console.log("Starting Vite in middleware mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static files from dist...");
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`தமிழ் கணிதம் server running on http://localhost:${PORT}`);
  });
}

startServer();
