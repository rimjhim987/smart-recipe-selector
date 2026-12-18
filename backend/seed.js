
import Database from "better-sqlite3";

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

const recipes = [
  {
    name: "Chicken Parm",
    time: "20 mins",
    difficulty: "Medium",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400"
  },
  {
    name: "Chicken and Broccoli",
    time: "47 mins",
    difficulty: "Medium",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"
  },
  {
    name: "Pasta",
    time: "35 mins",
    difficulty: "Easy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400"
  },
  {
    name: "Fried Shrimp",
    time: "25 mins",
    difficulty: "Easy",
    rating: 3.9,
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400"
  },
  {
    name: "Salmon",
    time: "45 mins",
    difficulty: "Difficult",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400"
  },
  {
    name: "Pho",
    time: "2 hours",
    difficulty: "Difficult",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400"
  },
  {
    name: "Hamburger",
    time: "28 mins",
    difficulty: "Easy",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
  },
  {
    name: "Chicken Salad",
    time: "22 mins",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400"
  },
  {
    name: "Margherita Pizza",
    time: "25 mins",
    difficulty: "Easy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
  },
  {
    name: "White Sauce Pasta",
    time: "30 mins",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
  },
  {
    name: "Veg Fried Rice",
    time: "20 mins",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
  },
  {
    name: "Chole Bhature",
    time: "45 mins",
    difficulty: "Hard",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500"
  },
  {
    name: "Masala Dosa",
    time: "35 mins",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
  },
  {
    name: "Paneer Tikka",
    time: "30 mins",
    difficulty: "Medium",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
  },
  {
    name: "Veg Manchurian",
    time: "35 mins",
    difficulty: "Medium",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
  },
  {
    name: "Momos",
    time: "40 mins",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
  },
  {
    name: "Aloo Paratha",
    time: "25 mins",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500"
  },
  {
    name: "Pav Bhaji",
    time: "30 mins",
    difficulty: "Medium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500"
  },
  {
    name: "Spring Rolls",
    time: "25 mins",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
  },
  {
    name: "Veg Burger",
    time: "20 mins",
    difficulty: "Easy",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500"
  },
  {
    name: "Dal Makhani",
    time: "50 mins",
    difficulty: "Medium",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
  },
  {
    name: "Rajma Chawal",
    time: "40 mins",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
  },
  {
    name: "Pesto Pasta",
    time: "25 mins",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
  },
  {
    name: "Chocolate Brownie",
    time: "40 mins",
    difficulty: "Medium",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
  },
  {
    name: "Pancakes",
    time: "15 mins",
    difficulty: "Easy",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500"
  },
  {
    name: "Fruit Salad",
    time: "10 mins",
    difficulty: "Easy",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500"
  },
  {
    name: "Chicken Biryani",
    time: "60 mins",
    difficulty: "Hard",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
  },
  {
    name: "Garlic Bread",
    time: "15 mins",
    difficulty: "Easy",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1619531040576-f9416740661b?w=500"
  }
];

const insertRecipe = db.prepare(`
  INSERT OR IGNORE INTO recipes
  (name, time, difficulty, rating, image)
  VALUES (?, ?, ?, ?, ?)
`);

const insertMany = db.transaction((recipes) => {
  for (const recipe of recipes) {
    insertRecipe.run(
      recipe.name,
      recipe.time,
      recipe.difficulty,
      recipe.rating,
      recipe.image
    );
  }
});

insertMany(recipes);

console.log(`${recipes.length} recipes processed successfully!`);

db.close();
