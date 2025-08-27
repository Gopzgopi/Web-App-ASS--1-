import React from "react";

function groupByDay(list) {
  const map = {};
  list.forEach(item => {
    const date = item.dt_txt.split(" ")[0];
    if (!map[date]) map[date] = [];
    map[date].push(item);
  });
  return map;
}

export default function ForecastCard({ forecast }) {
  if (!forecast) return null;
  const days = groupByDay(forecast.list);
  const dayKeys = Object.keys(days).slice(0, 5);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12, flex: 1 }}>
      {dayKeys.map(date => {
        const dayData = days[date][Math.min(4, days[date].length - 1)];
        const icon = dayData.weather?.[0]?.icon;
        const temp = Math.round(dayData.main.temp);
        const label = new Date(date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
        return (
          <div key={date} style={{ padding: 12, borderRadius: 12, background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
            {icon && <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="icon" width={64} height={64} style={{ margin: "0 auto" }} />}
            <div style={{ fontSize: 18, fontWeight: 700 }}>{temp}°C</div>
            <div style={{ fontSize: 12, textTransform: "capitalize" }}>{dayData.weather?.[0]?.description}</div>
          </div>
        );
      })}
    </div>
  );
}
