import { WeatherContext } from "../store/weatherdata";
import { useContext } from "react";
import { getPrecaution } from "../utils/precaution";
import { Text, Box } from "@chakra-ui/react";

const PrecautionMessage = () => {
  // import weather from use context and set the typeofweather temprature and humidity according to that.
  const { weather } = useContext(WeatherContext);
  const typeOfWeather = weather.typeOfWeather;
  const temprature = weather.temprature;
  const humidity = weather.humidity;
  // create a variable to save the weather alert message generated from chatGPT.
  let alertMessage = getPrecaution(typeOfWeather, temprature, humidity);
  return (
    <Box
      w={{ base: "100%", md: "80%", lg: "60%" }}
      mx="auto"
      bg="rgba(28, 110, 164, 0.2)"
      p={{ base: 3, md: 4, lg: 6 }}
      borderRadius="md"
      textAlign="center"
    >
      <Text fontSize={{ base: "16px", md: "18px", lg: "20px" }}>
        {alertMessage}
      </Text>
    </Box>
  );
};
export default PrecautionMessage;
