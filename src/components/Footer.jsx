import { Box } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box
      fontSize="sm"
      color="gray.300"
      textAlign="center"
      py={4}
      position={"absolute"}
      bottom={"5px"}
    >
      © {new Date().getFullYear()} Suffa Software and Tech. All rights reserved.
    </Box>
  );
};

export default Footer;
