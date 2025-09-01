export const getPrecaution = (typeOfWeather, temp, humidity) => {
  let message = "";

  switch (typeOfWeather) {
    case "Thunderstorm":
      message =
        "⛈️ Stay indoors, avoid open fields and tall trees during thunderstorms.";
      break;

    case "Drizzle":
      message = "🌦️ Light rain expected, carry an umbrella if going outside.";
      break;

    case "Rain":
      message =
        "🌧️ Carry umbrella/raincoat, avoid slippery roads, and stay indoors during heavy rain.";
      break;

    case "Snow":
      message =
        "❄️ Wear warm clothes, drive carefully, and beware of icy roads.";
      break;

    case "Mist":
    case "Fog":
      message = "🌫️ Low visibility, drive slowly and use fog lights.";
      break;

    case "Smoke":
    case "Haze":
    case "Dust":
      message =
        "🌁 Air quality may be poor, wear a mask and limit outdoor activity.";
      break;

    case "Sand":
    case "Ash":
      message =
        "🌪️ Dusty conditions, wear protective glasses and mask, avoid outdoor activity.";
      break;

    case "Squall":
      message =
        "💨 Sudden strong winds, stay indoors and secure loose objects.";
      break;

    case "Tornado":
      message =
        "🌪️ Take shelter immediately, avoid open spaces, stay away from windows.";
      break;

    case "Clear":
      if (temp > 35) {
        message =
          "☀️ Hot and sunny, drink water, wear sunscreen, and avoid going out at midday.";
      } else if (temp < 5) {
        message =
          "🌌 Clear but very cold, wear layered clothes and protect yourself from frostbite.";
      } else {
        message =
          "🌞 Pleasant clear weather, enjoy outdoor activities with basic precautions.";
      }
      break;

    case "Clouds":
      if (humidity > 70) {
        message =
          "☁️ Cloudy and humid, possible rain, carry an umbrella just in case.";
      } else {
        message = "⛅ Cloudy but stable weather, light precautions needed.";
      }
      break;

    default:
      message = "❓ No specific precaution available for this condition.";
  }

  return message;
};
