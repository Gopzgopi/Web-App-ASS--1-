import React, { useEffect, useState } from "react";
import axios from "axios";
import WeatherForm from "./components/WeatherForm";
import WeatherList from "./components/WeatherList";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
  const [weatherData, setWeatherData] = useState([]);

  const fetchData = async () => {
    const res = await axios.get(`${API_URL}/weather`);
    setWeatherData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addWeather = async (weather) => {
    await axios.post(`${API_URL}/weather`, weather);
    fetchData();
  };

  const deleteWeather = async (id) => {
    await axios.delete(`${API_URL}/weather/${id}`);
    fetchData();
  };

  const updateWeather = async (id, updated) => {
    await axios.put(`${API_URL}/weather/${id}`, updated);
    fetchData();
  };

  return (
    <div className="App">
      <h1>Weather App</h1>
      <WeatherForm addWeather={addWeather} />
      <WeatherList
        weatherData={weatherData}
        deleteWeather={deleteWeather}
        updateWeather={updateWeather}
      />
    </div>
  );
}

export default App;