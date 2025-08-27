import React, { useState } from "react";

function WeatherList({ weatherData, deleteWeather, updateWeather }) {
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});

  const handleEdit = (item) => {
    setEditingId(item._id);
    setEditValues(item);
  };

  const handleSave = (id) => {
    updateWeather(id, editValues);
    setEditingId(null);
  };

  return (
    <ul>
      {weatherData.map((item) => (
        <li key={item._id}>
          {editingId === item._id ? (
            <>
              <input
                type="text"
                value={editValues.location}
                onChange={(e) =>
                  setEditValues({ ...editValues, location: e.target.value })
                }
              />
              <button onClick={() => handleSave(item._id)}>Save</button>
            </>
          ) : (
            <>
              {item.location} ({item.startDate} → {item.endDate}) —{" "}
              {item.temperature}°C, {item.description}
              <button onClick={() => handleEdit(item)}>Edit</button>
              <button onClick={() => deleteWeather(item._id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default WeatherList;