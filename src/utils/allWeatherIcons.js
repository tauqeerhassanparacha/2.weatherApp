export const weatherIcons = (typeOfWeather, temp, humidity) => {
  let weatherIcon = "";

  switch (typeOfWeather) {
    case "Thunderstorm":
      weatherIcon = "⛈️";
      break;
    case "Drizzle":
      weatherIcon = "🌦️";
      break;

    case "Rain":
      weatherIcon = "🌧️";
      break;

    case "Snow":
      weatherIcon = "❄️";
      break;
    case "Clear":
      if (temp > 35) {
        weatherIcon = "☀️";
      } else if (temp < 5) {
        weatherIcon = "🌌";
      } else {
        weatherIcon = "🌞";
      }
      break;
    case "Clouds":
      if (humidity > 70) {
        weatherIcon = "☁️";
      } else {
        weatherIcon = "⛅";
      }
      break;

    default:
      return (weatherIcon = "");
  }

  return weatherIcon;
};
