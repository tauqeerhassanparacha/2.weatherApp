import "./App.css";
import DisplayWeather from "./components/DisplayWeather";
import Loading from "./components/Loading";
import PrecautionMessage from "./components/PrecautionMessage";
import SearchCity from "./components/SearchCity";
import WeatherDataProvider from "./store/weatherdata";
import { useContext } from "react";
import { WeatherContext } from "./store/weatherdata";
import { Box, Flex, VStack } from "@chakra-ui/react";
import backgroundImage from "./assets/background.jpg";
import Footer from "./components/Footer";

const AppContent = () => {
  const { waiting } = useContext(WeatherContext);
  return (
    <Box
      h={"100vh"}
      bgImage={`url(${backgroundImage})`}
      bgPosition="center"
      bgRepeat="no-repeat"
      bgSize="cover"
      color={"#E9E9E9"}
      px={{ base: 4, md: 8, lg: 16 }}
    >
      <VStack
        spacing={{ base: 4, md: 6, lg: 8 }}
        pt={{ base: "40px", md: "60px", lg: "70px" }}
      >
        <SearchCity />
        {waiting ? <Loading /> : <DisplayWeather />}
        {!waiting && <PrecautionMessage />}
        <Footer />
      </VStack>
    </Box>
  );
};

const App = () => {
  return (
    <WeatherDataProvider>
      <AppContent />
    </WeatherDataProvider>
  );
};
export default App;
