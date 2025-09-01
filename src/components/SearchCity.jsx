import { Box, Button, Center, Input } from "@chakra-ui/react";
import { WeatherContext } from "../store/weatherdata";
import { useContext, useState } from "react";
import { color } from "framer-motion";

const SearchCity = () => {
  const { city, setCity } = useContext(WeatherContext);
  const [inputVal, setInputVal] = useState("");

  const handleInput = (e) => {
    setInputVal(e.target.value);
  };

  const handleSearch = () => {
    setCity(inputVal);
  };

  return (
    <Box
      display={"flex"}
      flexDirection={{ base: "column", md: "row" }}
      justifyContent={"space-between"}
      alignItems={"center"}
      w={{ base: "100%", md: "80%", lg: "50%" }}
      gap={"10px"}
    >
      <Input
        type="text"
        value={inputVal}
        onChange={handleInput}
        placeholder="Enter city name ...."
        // w={"80%"}
        bg={"#e9e9e9"}
        color={"#1c6ea4"}
        fontSize={{ base: "18px", md: "20px", lg: "24px" }}
        flex={"1"}
      />
      <span>
        <Button
          onClick={handleSearch}
          w={{ base: "100%", md: "auto" }}
          _hover={{ bgColor: "#1c6ea4", color: "#e9e9e9" }}
          transition={"ease .3s"}
        >
          Search City
        </Button>
      </span>
    </Box>
  );
};

export default SearchCity;
