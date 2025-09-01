import { useContext } from "react";
import { WeatherContext } from "../store/weatherdata";
import { Box, Text, VStack } from "@chakra-ui/react";
import { formatTime } from "../utils/timeStamp";
import { weatherIcons } from "../utils/allWeatherIcons";

const DisplayWeather = () => {
  const { weather } = useContext(WeatherContext);
  const typeOfWeather = weather.typeOfWeather;
  const temprature = weather.temprature;
  const humidity = weather.humidity;
  let weatherIcon = weatherIcons(typeOfWeather, temprature, humidity);
  let tempratureRound = Math.round(weather.temprature);
  let feelsLikeRound = Math.round(weather.feelslike);

  return (
    <Box
      w={{ base: "100%", md: "90%", lg: "60%" }}
      display={"flex"}
      flexDirection={{ base: "column", md: "row" }}
      gap={{ base: "1rem", md: "2rem" }}
      fontSize={{ base: "1rem", md: "1.1rem", lg: "1.2rem" }}
    >
      {/* left box */}
      <Box
        w={{ base: "100%", md: "50%" }}
        // bgColor={"#1C6EA4"}
        bg="rgba(28, 110, 164, 0.3)"
        borderRadius={"md"}
        p={{ base: 4, md: 6 }}
        display={"flex"}
        flexDirection={"column"}
        gap={"10px"}
      >
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>Temprature</Text>
          <Text>{`${tempratureRound}°C`}</Text>
        </Box>

        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>Feels Like</Text>
          <Text>{`${feelsLikeRound}°C`}</Text>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>SunRise</Text>
          <Text>{formatTime(weather.sunRise)}</Text>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>SunSet</Text>
          <Text>{formatTime(weather.sunSet)}</Text>
        </Box>
      </Box>
      {/* right box */}
      <Box
        w={{ base: "100%", md: "50%" }}
        // bgColor={"#1C6EA4"}
        bg="rgba(28, 110, 164, 0.3)"
        borderRadius={"md"}
        p={{ base: 4, md: 6 }}
        display={"flex"}
        flexDirection={"column"}
        gap={"10px"}
      >
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>{weather.typeOfWeather}</Text>
          <Text fontSize={"3xl"}>{weatherIcon}</Text>
        </Box>
        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>Humidity</Text>
          <Text>{weather.humidity}</Text>
        </Box>

        <Box
          display={"flex"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>Pressure</Text>
          <Text>{weather.pressure}</Text>
        </Box>
      </Box>
    </Box>
  );
};

export default DisplayWeather;
