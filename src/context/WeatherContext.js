import { createContext, useReducer } from "react";

export const WeatherContext = createContext();

const initialState = {
  city: "",
  temp: null,
  windspeed: null,
  weatherCode: null,
  loading: false,
  error: null,
};

function weatherReducer(state, action) {
  switch (action.type) {
    case "SET_CITY":
      return { ...state, city: action.payload };
    case "SET_TEMP":
      return { ...state, temp: action.payload };
    case "SET_WINDSPEED":
      return { ...state, windspeed: action.payload };
    case "SET_WEATHER_CODE":
      return { ...state, weatherCode: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, temp: action.payload ? null : state.temp };
    default:
      return state;
  }
}

export const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  return (
    <WeatherContext.Provider value={{ state, dispatch }}>
      {children}
    </WeatherContext.Provider>
  );
};
