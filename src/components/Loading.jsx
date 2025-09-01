import { WeatherContext } from "../store/weatherdata";
import { useContext } from "react";
import { Text, Box } from "@chakra-ui/react";

const Loading = () => {
  const { loading } = useContext(WeatherContext);
  return (
    <Box
      w={{ base: "100%", md: "80%", lg: "60%" }} // full width on mobile, shrink on larger
      mx="auto"
      textAlign="center"
      p={{ base: 3, md: 4, lg: 6 }}
      bg="rgba(28, 110, 164, 0.2)" // light transparent background
      borderRadius="md"
    >
      <Text fontSize={{ base: "14px", md: "16px", lg: "18px" }}>
        For Weather Update Search your city name.
      </Text>
    </Box>
  );
};

export default Loading;
