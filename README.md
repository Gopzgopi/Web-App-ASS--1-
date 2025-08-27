# Weather App (Full-Stack)

A simple, technically solid weather app that fetches **live** data using OpenWeatherMap.

## Features
- Search by **city / zip / landmark**
- **Use current location** (browser geolocation)
- **Current weather** + **5-day forecast**
- Icons & key metrics (temp, humidity, wind, pressure)
- Backend hides the API key (security best practice)

## Tech
- Frontend: **React (Vite)**
- Backend: **Node.js + Express**
- API: **OpenWeatherMap**

---

## Setup

### 1) Clone & install
```bash
# in one terminal
cd backend
cp .env.example .env
# put your OpenWeather API key into .env
npm install
npm start   # runs on http://localhost:5000

# in another terminal
cd frontend
npm install
npm run dev  # runs on http://localhost:5173
```

> If your backend runs on a different host/port, set `VITE_API_BASE` in `frontend/.env`:
```
VITE_API_BASE=http://localhost:5000/api
```

### 2) Get an API key
Create a free account at OpenWeatherMap and put the key in `backend/.env`:
```
OPENWEATHER_KEY=your_openweather_api_key_here
PORT=5000
```

---

## Project Structure
```
weather-app/
 ├── backend/
 │    ├── server.js
 │    ├── package.json
 │    └── .env.example
 └── frontend/
      ├── index.html
      ├── vite.config.js
      ├── package.json
      └── src/
           ├── main.jsx
           ├── App.jsx
           ├── services/api.js
           └── components/
                ├── WeatherCard.jsx
                └── ForecastCard.jsx
```

---

## Notes
- You can enter city (`London`), zip (`94040`), or any place name that OpenWeather can resolve.
- To showcase extra skill, consider adding:
  - Unit toggle **°C/°F**
  - Error states & loading skeletons
  - PWA (installable app) / offline cache
  - Simple tests for util functions

Good luck with your internship! 🚀
