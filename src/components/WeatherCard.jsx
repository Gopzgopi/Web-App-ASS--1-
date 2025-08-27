import React from "react";
import { WiThermometer, WiHumidity, WiStrongWind, WiBarometer, WiDaySunny } from "react-icons/wi";

export default function WeatherCard({ data }) {
  if (!data) return null;
  const { main, weather, wind, name, sys } = data;
  const icon = weather?.[0]?.icon;
  const desc = weather?.[0]?.description;

  return (
    <div style={{ padding: 16, borderRadius: 12, background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", width: 300 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
        {name} {sys?.country ? `• ${sys.country}` : ""}
      </h2>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        {icon ? (
          <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="icon" width={64} height={64} />
        ) : (
          <WiDaySunny size={48} />
        )}
        <div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{Math.round(main.temp)}°C</div>
          <div style={{ textTransform: "capitalize" }}>{desc}</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8, fontSize: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><WiHumidity size={20}/> Humidity: {main.humidity}%</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><WiStrongWind size={20}/> Wind: {wind.speed} m/s</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><WiThermometer size={20}/> Feels: {Math.round(main.feels_like)}°C</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}><WiBarometer size={20}/> Pressure: {main.pressure} hPa</div>
      </div>
    </div>
  );
}
