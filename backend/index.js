import express from "express";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// DB connection helper
async function getConnection() {
  return mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
}

// Health check
app.get("/", (req, res) => {
  res.send("✅ Recycling Candidate Ranking API is running");
});

// Get ranked candidates
app.get("/rankings", async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute(`
      SELECT 
        c.id,
        c.name,
        c.experience_years,
        c.skills,
        e.total_score,
        r.rank_position
      FROM candidates c
      JOIN evaluations e ON c.id = e.candidate_id
      JOIN rankings r ON c.id = r.candidate_id
      ORDER BY r.rank_position
    `);
    await conn.end();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
