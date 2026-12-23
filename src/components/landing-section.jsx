
import {
  VStack,
  HStack,
  Button,
  Heading,
  Text,
  Image,
  Box,
} from "@chakra-ui/react";

import heroBg from "../assets/hero-section.png";
import ContactMe from "./contactMe";
import { a } from "framer-motion/m";

function HeroSection() {
  return (
    <Box
      w="100%"
      position="relative"
      overflow="hidden"
      minH={{ base: "auto", md: "90vh" }}
      aspectRatio={{ base: "16 / 9", md: "auto" }}
      display="flex"
      alignItems="center"
      bg="#163A5F"
      marginTop="55"

      // Desktop background
      bgImage={{
        base: "none",
        md: `linear-gradient(
          rgba(10,25,45,0.75),
          rgba(10,25,45,0.85)
        ), url(${heroBg})`,
      }}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
    >

      {/* Mobile Background Image */}
      <Image
        src={heroBg}
        display={{ base: "block", md: "none" }}
        position="absolute"
        top="0"
        left="0"
        w="100%"
        h="100%"
        objectFit="cover"
        zIndex={0}
      />

      {/* Gradient Overlay */}
      <Box
        display={{ base: "block", md: "none" }}
        position="absolute"
        inset="0"
        bgGradient="linear(to-b, rgba(10,25,45,0.65), rgba(10,25,45,0.85))"
        zIndex={1}
      />

      {/* Hero Content */}
      <VStack
        position="relative"
        zIndex={2}
        w="100%"
        align="flex-start"
        justify="center"
        px={{ base: 4, sm: 8, md: 12, lg: 20 }}
        py={{ base: 3, md: 10 }}
        spacing={{ base: 2, md: 5 }}
      >

        <Text
          color="blue.200"
          fontSize={{ base: "xs", md: "lg" }}
        >
          REACT.JS | WORDPRESS | SHOPIFY
        </Text>

        <Heading
          color="white"
          fontSize={{
            base: "xl",
            sm: "2xl",
            md: "5xl",
            lg: "6xl",
          }}
          maxW="700px"
          lineHeight="1.2"
        >
          Hi, I'm Umar.
          <br />
          Building Modern{" "}
          <Text as="span" color="blue.300">
            Web Experiences.
          </Text>
        </Heading>

        <Text
          color="gray.200"
          fontSize={{ base: "xs", sm: "sm", md: "lg" }}
          maxW="600px"
          lineHeight="1.6"
        >
          I'm a frontend developer specializing in React.js,
          WordPress and Shopify. I build responsive websites
          and powerful e-commerce solutions.
        </Text>

        <HStack
          spacing={{ base: 2, md: 4 }}
          flexWrap="wrap"
        >
          <Button
            as="a"
            href="/umar-cv.pdf"
            download
            colorScheme="blue"
            size={{ base: "xs", md: "lg" }}
          >
            Download CV ↓
          </Button>

          <Button
            as="a"
            href="#contact"
            variant="outline"
            color="white"
            borderColor="white"
            size={{ base: "xs", md: "lg" }}
            _hover={{
              bg: "white",
              color: "#163A5F",
            }}
          >
            Contact Me
          </Button>
        </HStack>

      </VStack>
    </Box>
  );
}

export default HeroSection;
