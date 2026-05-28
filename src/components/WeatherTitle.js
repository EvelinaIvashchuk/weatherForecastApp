import "../App.css";
import { useState, useEffect } from "react";

const WeatherTitle = ({ title, description }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("uk-UA", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

  const formatDate = (date) =>
    date.toLocaleDateString("uk-UA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="container">
      <span className="title-icon">🌤️</span>
      <h1 className="title">{title}</h1>
      <p className="subtitle">{description}</p>
      <p className="current-time">
        {formatDate(time)} &bull; {formatTime(time)}
      </p>
    </div>
  );
};

export default WeatherTitle;
