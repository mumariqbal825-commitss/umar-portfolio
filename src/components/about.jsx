
import { useState } from "react";
import { FaCss3Alt } from "react-icons/fa";
import './about.css';
import {
  Box,
  Container,
  SimpleGrid,
  Grid,
  GridItem,
  VStack,
  HStack,
  Heading,
  Text,
  Image,
  Button,
  Icon,
  Collapse,
} from "@chakra-ui/react";

import {
  SiReact,
  SiWordpress,
  SiShopify,
  SiJavascript,
  SiHtml5,
  SiElementor,
  SiWoocommerce,
} from "react-icons/si";

import aboutImage from "../assets/profile.jpg";

function AboutSection() {

  const [readMore, setReadMore] = useState(false);

  const skills = [
    {
      name: "React.js",
      icon: SiReact,
      color: "#61DAFB",
    },
    {
      name: "WordPress",
      icon: SiWordpress,
      color: "#21759B",
    },
    {
      name: "Shopify",
      icon: SiShopify,
      color: "#95BF47",
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
      color: "#F7DF1E",
    },
    {
      name: "HTML5",
      icon: SiHtml5,
      color: "#E34F26",
    },
    {
      name: "CSS3",
      icon: FaCss3Alt,
      color: "#1572B6",
    },
    {
      name: "Elementor",
      icon: SiElementor,
      color: "#92003B",
    },
    {
      name: "WooCommerce",
      icon: SiWoocommerce,
      color: "#96588A",
    },
  ];

  return (
    <Box
      id="about"
      bgGradient="linear(to-br, #EAF4FF, #DDF5F4)"
      py={{ base: 12, md: 20 }}
      overflow="hidden"
    >
      <Container maxW="1300px">

        {/* About Introduction */}

        <Grid
          templateColumns={{
            base: "1fr",
            md: "0.8fr 1.2fr",
          }}
          gap={{ base: 8, md: 12 }}
          alignItems="center"
        >

          {/* Left Image */}

          <GridItem>
            <Box className="aboutImg"
              maxW={{ base: "380px", md: "100%" }}
              mx="auto"
              overflow="hidden"
              borderRadius="2xl"
              boxShadow="xl"
              transition="transform 0.3s"
              _hover={{
                transform: "translateY(-5px)",
              }}
            >
              <Image
                src={aboutImage}
                alt="Umar - Web Developer"
                w="100%"
                h={{ base: "400px", sm: "380px", md: "520px" }}
                objectFit="cover"
              />
            </Box>
          </GridItem>

          {/* Right About Content */}

          <GridItem>
            <VStack
              align="flex-start"
              spacing={4}
            >

              <Text
                color="blue.600"
                fontWeight="bold"
                fontSize="lg"
                letterSpacing="2px"
              >
                ABOUT ME
              </Text>

              <Heading
                color="#163A5F"
                fontSize={{
                  base: "2xl",
                  sm: "3xl",
                  md: "4xl",
                }}
                lineHeight="1.3"
              >
                Passionate About Building
                <Text as="span" color="blue.500">
                  {" "}Modern Web Experiences.
                </Text>
              </Heading>

              <Text
                color="#263746"
                fontSize={{ base: "md", md: "lg" }}
                fontWeight="semibold"
                lineHeight="1.7"
              >
                I'm passionate about designing and developing
                beautiful, responsive, and user-friendly websites.
              </Text>

              <Text
                color="gray.700"
                fontSize={{ base: "sm", md: "md" }}
                lineHeight="1.9"
              >
                I'm Muhammad Umar, a web developer specializing
                in React.js, WordPress, and Shopify.

                I enjoy turning ideas into practical digital
                experiences by building modern websites and
                powerful e-commerce solutions.
              </Text>

              {/* Additional Information */}

              <Collapse in={readMore} animateOpacity>
                <Text
                  color="gray.700"
                  fontSize={{ base: "sm", md: "md" }}
                  lineHeight="1.9"
                  pb={2}
                >
                  My experience includes developing responsive
                  interfaces, customizing WordPress websites,
                  building Shopify stores, and working with
                  WooCommerce integrations.

                  I'm continuously learning new technologies,
                  improving my development skills, and exploring
                  better ways to solve real-world problems.
                </Text>
              </Collapse>

              {/* Buttons */}

              <HStack
                w="100%"
                spacing={3}
                flexWrap="wrap"
                pt={2}
              >
                <Button
                  colorScheme="blue"
                  size={{ base: "md", md: "lg" }}
                  flex="1"
                  onClick={() => setReadMore(!readMore)}
                  rightIcon={
                    <Text fontSize="lg">
                      {readMore ? "↑" : "→"}
                    </Text>
                  }
                >
                  {readMore ? "Read Less" : "Read More"}
                </Button>

                <Button
                  as="a"
                  href="#projects"
                  bg="white"
                  color="#163A5F"
                  size={{ base: "md", md: "lg" }}
                  flex="1"
                  border="1px solid"
                  borderColor="blue.100"
                  _hover={{
                    bg: "#163A5F",
                    color: "white",
                  }}
                >
                  View Projects
                </Button>
              </HStack>

            </VStack>
          </GridItem>

        </Grid>

        {/* Skills Section */}

        <Box mt={{ base: 14, md: 20 }}>

          <VStack
            align="flex-start"
            spacing={2}
            mb={7}
          >
            <Text
              color="blue.600"
              fontWeight="bold"
              letterSpacing="2px"
              fontSize="sm"
            >
              WHAT I WORK WITH
            </Text>

            <Heading
              color="#163A5F"
              fontSize={{ base: "2xl", md: "3xl" }}
            >
              My Skills
            </Heading>

            <Text color="gray.600" fontSize="md">
              Technologies and tools I use to build websites
              and digital experiences.
            </Text>
          </VStack>

          {/* Skills Grid */}

          <SimpleGrid
            columns={{
              base: 2,
              sm: 2,
              md: 3,
              lg: 4,
            }}
            spacing={{ base: 3, md: 4 }}
            id="skills"
          >

            {skills.map((skill) => (
              <HStack
                key={skill.name}
                bg="white"
                p={{ base: 4, md: 5 }}
                spacing={{ base: 3, md: 4 }}
                borderRadius="xl"
                border="1px solid"
                borderColor="gray.100"
                boxShadow="sm"
                transition="all 0.3s"
                _hover={{
                  transform: "translateY(-5px)",
                  boxShadow: "lg",
                  borderColor: "blue.200",
                }}
              >

                <Icon
                  as={skill.icon}
                  boxSize={{ base: 7, md: 9 }}
                  color={skill.color}
                  flexShrink={0}
                />

                <Text
                  color="#263746"
                  fontWeight="semibold"
                  fontSize={{
                    base: "sm",
                    md: "md",
                  }}
                >
                  {skill.name}
                </Text>

              </HStack>
            ))}

          </SimpleGrid>


          {/* Professional Experience */}

          <Box mt={{ base: 14, md: 20 }} id="projects">

            <VStack align="flex-start" spacing={2} mb={7}>
              <Text
                color="blue.600"
                fontWeight="bold"
                letterSpacing="2px"
                fontSize="sm"
              >
                PROFESSIONAL EXPERIENCE
              </Text>

              <Heading
                color="#163A5F"
                fontSize={{ base: "2xl", md: "3xl" }}
              >
                My Development Experience
              </Heading>

              <Text color="gray.600">
                Practical experience in building and customizing
                modern e-commerce websites.
              </Text>
            </VStack>

            <VStack align="stretch" spacing={4}>

              {/* Shopify */}
              <HStack
                bg="white"
                p={{ base: 4, md: 6 }}
                borderRadius="xl"
                boxShadow="sm"
                border="1px solid"
                borderColor="gray.100"
                spacing={4}
                align="flex-start"
              >
                <Box
                  bg="green.50"
                  p={3}
                  borderRadius="lg"
                >
                  <Text fontSize="2xl">🛍️</Text>
                </Box>

                <Box flex="1">
                  <Heading color="#163A5F" fontSize="lg">
                    Shopify Development
                  </Heading>

                  <Text color="gray.600" fontSize="sm" mt={2}>
                    Hands-on experience in Shopify store development,
                    storefront customization and e-commerce functionality.
                  </Text>

                  <Text color="blue.600" fontWeight="semibold" mt={3} >
                    Project: Zoil.site
                  </Text>
                </Box>
              </HStack>

              {/* WordPress */}
              <HStack
                bg="white"
                p={{ base: 4, md: 6 }}
                borderRadius="xl"
                boxShadow="sm"
                border="1px solid"
                borderColor="gray.100"
                spacing={4}
                align="flex-start"
              >
                <Box
                  bg="blue.50"
                  p={3}
                  borderRadius="lg"
                >
                  <Text fontSize="2xl">🌐</Text>
                </Box>

                <Box flex="1">
                  <Heading color="#163A5F" fontSize="lg">
                    WordPress Development
                  </Heading>

                  <Text color="gray.600" fontSize="sm" mt={2}>
                    Practical experience with WordPress, WooCommerce,
                    Elementor and e-commerce website customization.
                  </Text>

                  <Text color="blue.600" fontWeight="semibold" mt={3} as="a" href="https://naseemenoor.com/">
                    Project: Naseeménoor.com
                  </Text>
                </Box>
              </HStack>

            </VStack>
          </Box>


        </Box>

      </Container>
    </Box>
  );
}

export default AboutSection;
