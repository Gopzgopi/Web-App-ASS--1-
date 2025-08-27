const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

// Debug: check if your API key loads correctly
console.log("Loaded API Key:", process.env.OPENWEATHER_KEY);

const app = express();
app.use(cors());

const API_KEY = process.env.OPENWEATHER_KEY;
const PORT = process.env.PORT || 5000;

// Health check
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Current weather by city query or coordinates
app.get("/api/weather", async (req, res) => {
  const { q, lat, lon } = req.query;
  try {
    let url;
    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    } else if (q) {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&appid=${API_KEY}&units=metric`;
    } else {
      return res.status(400).json({ error: "Provide city name (q) or coordinates (lat, lon)" });
    }
    const { data } = await axios.get(url);
    res.json(data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ error: err.response?.data?.message || "Error fetching weather data" });
  }
});

// 5-day / 3-hour forecast
app.get("/api/forecast", async (req, res) => {
  const { q, lat, lon } = req.query;
  try {
    let url;
    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    } else if (q) {
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(q)}&appid=${API_KEY}&units=metric`;
    } else {
      return res.status(400).json({ error: "Provide city name (q) or coordinates (lat, lon)" });
    }
    const { data } = await axios.get(url);
    res.json(data);
  } catch (err) {
    const status = err.response?.status || 500;
    res.status(status).json({ error: err.response?.data?.message || "Error fetching forecast data" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
