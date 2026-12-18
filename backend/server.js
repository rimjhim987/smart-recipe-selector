
import express from "express";
import cors from "cors";
import Database from "better-sqlite3";

const app = express();

app.use(cors());
app.use(express.json());


const db = new Database("data.db");


db.exec(`
  CREATE TABLE IF NOT EXISTS recipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    time TEXT,
    difficulty TEXT,
    rating REAL,
    image TEXT
  )
`);


app.get("/api/recipes", (req, res) => {
  try {
    const recipes = db
      .prepare("SELECT * FROM recipes ORDER BY id ASC")
      .all();

    res.json(recipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.get("/api/recipes/:id", (req, res) => {
  try {
    const recipe = db
      .prepare("SELECT * FROM recipes WHERE id = ?")
      .get(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.json(recipe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.post("/api/recipes", (req, res) => {
  try {
    const { name, time, difficulty, rating, image } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Recipe name is required" });
    }

    const result = db
      .prepare(`
        INSERT INTO recipes (name, time, difficulty, rating, image)
        VALUES (?, ?, ?, ?, ?)
      `)
      .run(name, time, difficulty, rating, image);

    res.status(201).json({
      message: "Recipe added successfully",
      id: result.lastInsertRowid
    });

  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({ message: "Recipe already exists" });
    }

    res.status(500).json({ error: error.message });
  }
});


app.put("/api/recipes/:id", (req, res) => {
  try {
    const { name, time, difficulty, rating, image } = req.body;

    const result = db
      .prepare(`
        UPDATE recipes
        SET name = ?, time = ?, difficulty = ?, rating = ?, image = ?
        WHERE id = ?
      `)
      .run(name, time, difficulty, rating, image, req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.json({ message: "Recipe updated successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/recipes/:id", (req, res) => {
  try {
    const result = db
      .prepare("DELETE FROM recipes WHERE id = ?")
      .run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.json({ message: "Recipe deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.listen(3000, () => {
  console.log("Recipe Finder backend running at http://localhost:3000");
});
