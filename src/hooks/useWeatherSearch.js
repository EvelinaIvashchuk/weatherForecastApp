import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

const useWeatherSearch = () => {
  const { dispatch } = useContext(WeatherContext);

  const searchWeather = async (inputCity, setInputCity) => {
    if (inputCity.trim() === "") return;

    try {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(inputCity)}&count=1&language=uk`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        dispatch({ type: "SET_ERROR", payload: "Місто не знайдено. Спробуйте інше." });
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&wind_speed_unit=kmh`
      );
      const data = await response.json();

      dispatch({ type: "SET_CITY", payload: name });
      dispatch({ type: "SET_TEMP", payload: data.current_weather.temperature });
      dispatch({ type: "SET_WINDSPEED", payload: data.current_weather.windspeed });
      dispatch({ type: "SET_WEATHER_CODE", payload: data.current_weather.weathercode });

      setInputCity("");
    } catch (error) {
      console.error("Помилка:", error);
      dispatch({ type: "SET_ERROR", payload: "Помилка при отриманні даних. Перевірте підключення." });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  return { searchWeather };
};

export default useWeatherSearch;
