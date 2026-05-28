import "./App.css";
import { useState, useRef, useEffect, useContext } from "react";
import WeatherTitle from "./components/WeatherTitle";
import WeatherInfo from "./components/WeatherInfo";
import Forecast from "./components/Forecast";
import Card from "./components/Card";
import Modal from "./components/Modal";
import { WeatherContext } from "./context/WeatherContext";
import useWeatherSearch from "./hooks/useWeatherSearch";

const forecastData = [
  { day: "Пн", temp: 20, icon: "🌤️" },
  { day: "Вт", temp: 22, icon: "☀️" },
  { day: "Ср", temp: 18, icon: "🌧️" },
  { day: "Чт", temp: 25, icon: "☀️" },
  { day: "Пт", temp: 17, icon: "⛈️" },
  { day: "Сб", temp: 21, icon: "🌤️" },
  { day: "Нд", temp: 23, icon: "☀️" },
];

function App() {
  const [inputCity, setInputCity] = useState("");
  const [showModal, setShowModal] = useState(false);
  const inputRef = useRef(null);

  const { state } = useContext(WeatherContext);
  const { searchWeather } = useWeatherSearch();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <>
      <div className="app">
        <Card>
          <WeatherTitle
            title="Прогноз погоди"
            description="Актуальна погода у будь-якому місті світу"
          />
        </Card>

        <Card>
          <form
            className="search-form"
            onSubmit={(e) => {
              e.preventDefault();
              searchWeather(inputCity, setInputCity);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              placeholder="Введіть місто..."
              className="city-input"
            />
            <button type="submit" className="search-btn primary">
              🔍 Пошук
            </button>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="search-btn"
            >
              ℹ️
            </button>
          </form>
        </Card>

        <Card>
          <WeatherInfo
            city={state.city}
            temp={state.temp}
            loading={state.loading}
            windspeed={state.windspeed}
            weatherCode={state.weatherCode}
            error={state.error}
          />
        </Card>

        <Card>
          <Forecast data={forecastData} />
        </Card>
      </div>

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>🌍 Про додаток</h2>
          <p>
            Прогноз погоди у реальному часі за допомогою Open-Meteo API.
          </p>
          <p>
            Введіть назву будь-якого міста світу — підтримуються українська та англійська мови.
          </p>
        </Modal>
      )}
    </>
  );
}

export default App;
