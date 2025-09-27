require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/messages", (req, res) => {
  db.query("SELECT * FROM messages ORDER BY timestamp ASC", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.post("/messages", (req, res) => {
  const { sender, message } = req.body;
  db.query("INSERT INTO messages (sender, message) VALUES (?, ?)", [sender, message], (err, result) => {
    if (err) throw err;
    res.json({ success: true });
  });
});

// ✅ Use .env PORT
const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
