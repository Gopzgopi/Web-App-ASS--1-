import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export const fetchWeather = (params) => axios.get(`${API_BASE}/weather`, { params });
export const fetchForecast = (params) => axios.get(`${API_BASE}/forecast`, { params });
