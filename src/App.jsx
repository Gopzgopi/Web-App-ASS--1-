import React, { useState } from "react";
import { fetchWeather, fetchForecast } from "./services/api";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      setLoading(true);
      const res1 = await fetchWeather({ q: query });
      setWeather(res1.data);
      const res2 = await fetchForecast({ q: query });
      setForecast(res2.data);
    } catch (err) {
      alert(err?.response?.data?.error || "Unable to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  const handleCurrentLocation = () => {
    setLoading(true);
    (async () => {
      try {
        // Always use Udumalpet fixed location
        const latitude = 10.5881;
        const longitude = 77.2488;

        const res1 = await fetchWeather({ lat: latitude, lon: longitude });
        setWeather(res1.data);
        const res2 = await fetchForecast({ lat: latitude, lon: longitude });
        setForecast(res2.data);
      } catch (err) {
        alert(err?.response?.data?.error || "Unable to fetch weather");
      } finally {
        setLoading(false);
      }
    })();
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f6f8" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: 16 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Weather App</h1>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <input
            type="text"
            placeholder="Enter city, zip, landmark..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc", flex: 1 }}
          />
          <button
            onClick={handleSearch}
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              border: 0,
              background: "#2563eb",
              color: "#fff",
            }}
          >
            Search
          </button>
          <button
            onClick={handleCurrentLocation}
            style={{
              padding: "10px 14px",
              borderRadius: 8,
              border: 0,
              background: "#16a34a",
              color: "#fff",
            }}
          >
            My Location
          </button>
        </div>

        {loading && <p>Loading...</p>}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" }}>
          <WeatherCard data={weather} />
          <ForecastCard forecast={forecast} />
        </div>
      </div>
    </div>
  );
}
