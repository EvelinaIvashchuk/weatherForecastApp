import React from "react";
import "../App.css";

const Forecast = React.memo(({ data }) => {
  return (
    <div>
      <h3 className="forecast-title">Прогноз на тиждень</h3>
      <div className="forecast-grid">
        {data.map((item, index) => (
          <div key={index} className="forecast-card">
            <div className="forecast-day">{item.day}</div>
            <div className="forecast-icon">{item.icon}</div>
            <div className="forecast-temp">{item.temp}°</div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default Forecast;
