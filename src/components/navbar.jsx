
import { HStack, Link, Box, Image } from "@chakra-ui/react";
import logo from "../assets/logo.png";
import { useState, useEffect } from "react";

function Navbar() {

  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);


  return (
    <Box
      boxShadow="0 2px 12px rgba(0,0,0,0.12)"
      position="fixed"
      top={showNavbar ? "0" : "-100px"}
      left="0"
      w="100%"
      zIndex="1000"
      bg="#163A5F"
      transition="top 0.35s ease-in-out"
    >
      <HStack
        justify="space-between"
        w="100%"
        color="white"
        px={{ base: 2, md: 6 }}
        py={{ base: 3, md: 4 }}
      >
        <Box ml={5}>
          <Image
            boxSize={{ base: "40px", md: "50px" }}
            src={logo}
            alt="Umar Logo"
            borderRadius="full"
            objectFit="cover"
            transition="all 0.3s ease"
            _hover={{ transform: "scale(1.08)" }}
          />
        </Box>

        <Box mr={5}>
          <HStack
            spacing={{ base: 2, md: 8 }}
            fontSize={{ base: "xs", md: "lg" }}
          >
            {["Home", "About", "Projects", "Contact"].map((item, index) => (
              <Link
                key={item}
                href={["/", "#about", "#Projuct", "#contact"][index]}
                position="relative"
                fontSize="lg"
                fontWeight="500"
                color="white"
                transition="color 0.3s ease, transform 0.3s ease"
                _after={{
                  content: '""',
                  position: "absolute",
                  bottom: "-6px",
                  left: "0",
                  width: "100%",
                  height: "2px",
                  bg: "#38A169",
                  transform: "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform 0.3s ease",
                }}
                _hover={{
                  color: "#68D391",
                  transform: "translateY(-2px)",
                  textDecoration: "none",
                  _after: {
                    transform: "scaleX(1)",
                  },
                }}
              >
                {item}
              </Link>
            ))}
          </HStack>
        </Box>
      </HStack>
    </Box>
  );
}

export default Navbar;
