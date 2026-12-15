require("dotenv").config();

const express = require("express");
const path = require("path");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "social_network_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(500).json({ status: "error", message: "Database connection failed" });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT user_id, username, joined_on, is_private FROM Users ORDER BY user_id"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not load users" });
  }
});

app.get("/api/feed", async (req, res) => {
  try {
    const userId = Number(req.query.user_id || 1);
    const [rows] = await pool.execute(
      `SELECT p.post_id, p.user_id, u.username, p.caption, p.created_at,
              COUNT(pl.user_id) AS like_count
       FROM Post p
       JOIN Users u ON u.user_id = p.user_id
       LEFT JOIN PostLike pl ON pl.post_id = p.post_id
       WHERE p.user_id = ? OR p.user_id IN (
         SELECT following_id FROM Follow WHERE follower_id = ?
       )
       GROUP BY p.post_id, p.user_id, u.username, p.caption, p.created_at
       ORDER BY p.created_at DESC
       LIMIT 30`,
      [userId, userId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Could not load feed" });
  }
});

app.post("/api/posts", async (req, res) => {
  const { user_id, caption } = req.body;
  if (!Number.isInteger(Number(user_id)) || !caption || !caption.trim()) {
    return res.status(400).json({ error: "A valid user_id and caption are required" });
  }
  try {
    const [result] = await pool.execute(
      "INSERT INTO Post (user_id, caption, created_at) VALUES (?, ?, NOW())",
      [Number(user_id), caption.trim()]
    );
    res.status(201).json({ post_id: result.insertId, message: "Post created" });
  } catch (error) {
    res.status(500).json({ error: "Could not create post" });
  }
});

app.post("/api/posts/:postId/like", async (req, res) => {
  const postId = Number(req.params.postId);
  const userId = Number(req.body.user_id);
  if (!Number.isInteger(postId) || !Number.isInteger(userId)) {
    return res.status(400).json({ error: "Valid post and user IDs are required" });
  }
  try {
    await pool.execute(
      "INSERT INTO PostLike (user_id, post_id, liked_at) VALUES (?, ?, NOW())",
      [userId, postId]
    );
    res.status(201).json({ message: "Post liked" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "You have already liked this post" });
    }
    res.status(500).json({ error: "Could not like post" });
  }
});

app.post("/api/users/:userId/follow", async (req, res) => {
  const followerId = Number(req.body.follower_id);
  const followingId = Number(req.params.userId);
  if (!Number.isInteger(followerId) || !Number.isInteger(followingId)) {
    return res.status(400).json({ error: "Valid user IDs are required" });
  }
  try {
    await pool.execute(
      "INSERT INTO Follow (follower_id, following_id) VALUES (?, ?)",
      [followerId, followingId]
    );
    res.status(201).json({ message: "User followed" });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Already following this user" });
    }
    if (error.code === "ER_CHECK_CONSTRAINT_VIOLATED") {
      return res.status(400).json({ error: "You cannot follow yourself" });
    }
    res.status(500).json({ error: "Could not follow user" });
  }
});

app.get("/api/engagement", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT v.post_id, v.user_id, u.username, v.caption, v.like_count FROM vw_post_engagement v JOIN Users u ON u.user_id = v.user_id ORDER BY v.like_count DESC"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Run database/05_view_and_bonus.sql to create the view" });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Social Network App running at http://localhost:${PORT}`);
});