require("dotenv").config();

const express = require("express");
const { createAccessToken } = require("./src/ngeniusService");

const app = express();
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "eon-coating backend" });
});

// Creates a new N-Genius access token and returns it.
app.post("/api/access-token", async (req, res) => {
  try {
    const token = await createAccessToken();
    res.json(token);
  } catch (err) {
    console.error("Failed to create access token:", err.message, err.details || "");
    res.status(err.status || 500).json({
      message: "Failed to create access token",
      error: err.message,
      details: err.details,
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
