import React from "react";
import "../App.css";

const getWeatherInfo = (code) => {
  if (code === 0)  return { label: "Ясно",       icon: "☀️" };
  if (code <= 3)   return { label: "Хмарно",     icon: "⛅" };
  if (code <= 48)  return { label: "Туман",       icon: "🌫️" };
  if (code <= 55)  return { label: "Мряка",       icon: "🌦️" };
  if (code <= 65)  return { label: "Дощ",         icon: "🌧️" };
  if (code <= 75)  return { label: "Сніг",        icon: "🌨️" };
  if (code <= 82)  return { label: "Злива",       icon: "🌦️" };
  if (code <= 86)  return { label: "Снігопад",    icon: "❄️" };
  return              { label: "Гроза",       icon: "⛈️" };
};

const WeatherInfo = React.memo(({ city, temp, loading, windspeed, weatherCode, error }) => {
  if (loading) {
    return (
      <div className="loading-wrapper">
        <div className="spinner"></div>
        <p className="loading-text">Завантаження...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <p className="weather-empty">⚠️ {error}</p>
      </div>
    );
  }

  if (temp === null) {
    return (
      <div className="container">
        <p className="weather-empty">🔍 Введіть місто для перегляду погоди</p>
      </div>
    );
  }

  const { label, icon } = getWeatherInfo(weatherCode);

  return (
    <div className="weather-main">
      <div className="weather-icon-large">{icon}</div>
      <div className="temperature-display">
        <span className="temp-value">{Math.round(temp)}</span>
        <span className="temp-unit">°C</span>
      </div>
      <div className="city-name">{city}</div>
      <div className="weather-condition">{label}</div>
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <span className="detail-value">{windspeed} км/г</span>
          <span className="detail-label">Вітер</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🌡️</span>
          <span className="detail-value">{Math.round(temp)}°C</span>
          <span className="detail-label">Температура</span>
        </div>
      </div>
    </div>
  );
});

export default WeatherInfo;
