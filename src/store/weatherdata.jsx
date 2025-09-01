import React from "react";
import { createContext, useEffect, useState } from "react";

export const WeatherContext = createContext();
// import data from the  api
const API_KEY = import.meta.env.VITE_API_KEY;

const WeatherDataProvider = ({ children }) => {
  const [weather, setWeather] = useState({
    temprature: "",
    feelslike: "",
    sunRise: "",
    sunSet: "",
    typeOfWeather: "",
    humidity: "",
    pressure: "",
  });
  const [city, setCity] = useState();
  const [waiting, setWaiting] = useState(true);

  const apiKeyAddress = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  useEffect(() => {
    if (!city) return;
    setWaiting(true);
    fetch(apiKeyAddress)
      .then((response) => response.json())
      .then((data) => {
        setWeather({
          temprature: data.main.temp,
          feelslike: data.main.feels_like,
          sunRise: data.sys.sunrise,
          sunSet: data.sys.sunset,
          typeOfWeather: data.weather[0].main,
          humidity: data.main.humidity,
          pressure: data.main.pressure,
        });
        setWaiting(false);
      })
      .catch((error) => {
        console.error("Error fetching the weather data:", error);
        setWaiting(false);
      });
  }, [city]);
  return (
    <WeatherContext.Provider
      value={{ city, setCity, weather, setWeather, waiting, setWaiting }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherDataProvider;
