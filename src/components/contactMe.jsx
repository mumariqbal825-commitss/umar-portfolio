
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  SimpleGrid,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Input,
  Textarea,
  Button,
  Stack,
} from "@chakra-ui/react";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useToast } from "@chakra-ui/react";

function ContactMe() {
  const toast = useToast();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },

    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .required("Name is required"),

      email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),

      subject: Yup.string()
        .required("Subject is required"),

      message: Yup.string()
        .min(10, "Message must be at least 10 characters")
        .required("Message is required"),
    }),


    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        const response = await fetch(
          "http://api.umardev.com/api/contact",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(values),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to send message");
        }

        resetForm();

        toast({
          title: "Message Sent Successfully!",
          description: "Thank you for contacting me. I'll get back to you soon.",
          status: "success",
          duration: 5000,
          isClosable: true,
          position: "top",
        });

        if (!data.emailSent) {
          console.warn("Email notification failed, but message was saved.");
        }

      } catch (error) {
        console.error("Contact form error:", error);

        toast({
          title: "Something went wrong",
          description: error.message || "Please try again later.",
          status: "error",
          duration: 5000,
          isClosable: true,
          position: "top",
        });

      } finally {
        setSubmitting(false);
      }
    },

  });

  return (
    <Box
      id="contact"
      bg="#F1F5F9"
      py={{ base: 12, md: 20 }}
    >
      <Container maxW="1200px">

        {/* Section Heading */}
        <VStack spacing={3} mb={{ base: 8, md: 12 }}>
          <Text
            color="blue.600"
            fontWeight="bold"
            letterSpacing="2px"
            fontSize="sm"
          >
            GET IN TOUCH
          </Text>

          <Heading
            color="#163A5F"
            fontSize={{ base: "3xl", md: "4xl" }}
            textAlign="center"
          >
            Let's Work Together
          </Heading>

          <Text
            color="gray.600"
            textAlign="center"
            maxW="550px"
            fontSize={{ base: "sm", md: "md" }}
          >
            Have a project in mind? I'd love to hear about it.
            Let's discuss how I can help bring your ideas to life.
          </Text>
        </VStack>

        {/* Main Contact Layout */}
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          spacing={0}
          borderRadius="2xl"
          overflow="hidden"
          boxShadow="xl"
        >

          {/* Left Contact Information */}
          <Box
            bg="#163A5F"
            color="white"
            p={{ base: 6, md: 10 }}
            order={{ base: 2, md: 1 }}

          >
            <VStack
              align="flex-start"
              spacing={6}
              h="100%"
            >
              <Heading fontSize="2xl">
                Contact Information
              </Heading>

              <Text color="blue.100" lineHeight="1.8">
                Feel free to reach out for website development,
                e-commerce solutions, or any project inquiries.
              </Text>

              <Box>
                <Text fontWeight="bold" mb={1}>
                  Services
                </Text>
                <Text color="blue.100" lineHeight="1.8">
                  React.js Development
                  <br />
                  WordPress Development
                  <br />
                  Shopify Development
                  <br />
                  E-commerce Solutions
                </Text>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={1}>
                  Let's Connect
                </Text>
                <Text color="blue.100">
                  I'm always open to discussing new projects
                  and opportunities.
                </Text>
              </Box>

              <Box mt="auto" pt={5}>
                <Text
                  fontSize="sm"
                  color="blue.200"
                >
                  © 2026 Umar. All rights reserved.
                </Text>
              </Box>
            </VStack>
          </Box>

          {/* Right Contact Form */}
          <Box
            bg="white"
            p={{ base: 6, md: 10 }}
            order={{ base: 1, md: 2 }}
          >
            <form onSubmit={formik.handleSubmit}>
              <VStack spacing={5} align="stretch">

                {/* Honeypot Field - Spam Protection */}
                <Box
                  position="absolute"
                  left="-9999px"
                  aria-hidden="true"
                >
                  <Input
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formik.values.website}
                    onChange={formik.handleChange}
                  />
                </Box>
                <Heading
                  color="#163A5F"
                  fontSize="2xl"
                  mb={2}
                >
                  Send Me a Message
                </Heading>

                {/* Name */}
                <FormControl
                  isInvalid={
                    formik.touched.name && !!formik.errors.name
                  }
                  isRequired
                >
                  <FormLabel>Name</FormLabel>

                  <Input
                    name="name"
                    placeholder="Enter your name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    focusBorderColor="blue.500"
                  />

                  <FormErrorMessage>
                    {formik.errors.name}
                  </FormErrorMessage>
                </FormControl>

                {/* Email */}
                <FormControl
                  isInvalid={
                    formik.touched.email && !!formik.errors.email
                  }
                  isRequired
                >
                  <FormLabel>Email Address</FormLabel>

                  <Input
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    focusBorderColor="blue.500"
                  />

                  <FormErrorMessage>
                    {formik.errors.email}
                  </FormErrorMessage>
                </FormControl>

                {/* Subject */}
                <FormControl
                  isInvalid={
                    formik.touched.subject && !!formik.errors.subject
                  }
                  isRequired
                >
                  <FormLabel>Subject</FormLabel>

                  <Input
                    name="subject"
                    placeholder="Project inquiry"
                    value={formik.values.subject}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    focusBorderColor="blue.500"
                  />

                  <FormErrorMessage>
                    {formik.errors.subject}
                  </FormErrorMessage>
                </FormControl>

                {/* Message */}
                <FormControl
                  isInvalid={
                    formik.touched.message && !!formik.errors.message
                  }
                  isRequired
                >
                  <FormLabel>Message</FormLabel>

                  <Textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    rows={5}
                    resize="vertical"
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    focusBorderColor="blue.500"
                  />

                  <FormErrorMessage>
                    {formik.errors.message}
                  </FormErrorMessage>
                </FormControl>

                {/* Submit Button */}
                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  w="100%"
                  isLoading={formik.isSubmitting}
                  loadingText="Sending..."
                  _hover={{
                    bg: "#163A5F",
                    transform: "translateY(-2px)",
                  }}
                  transition="all 0.2s"
                >
                  Send Message
                </Button>

              </VStack>
            </form>
          </Box>

        </SimpleGrid>
      </Container>
    </Box>
  );
}

export default ContactMe;
