const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "money-tracker-backend" });
});

// Example route placeholder
app.get("/api", (_req, res) => {
  res.json({
    name: "money-tracker-backend",
    status: "running",
  });
});

module.exports = app;
