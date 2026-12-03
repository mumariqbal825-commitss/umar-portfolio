import { HStack,Link,Box,Heading,Text, Image } from "@chakra-ui/react";
import logo from "../assets/logo.png"

function Navbar() {
    return(
        <dev>
            <HStack justify="space-between" w="100%" bg="#163A5F" textColor={"white"} px={{ base: 2, md: 6 }} py={{base:3, md: 4}}>
                <Box ml={5}>
                    <Image
                        boxSize={{ base: "40px", md: "50px" }}
                        src= {logo}
                        alt="Umar Logo"
                        borderRadius="full"
                        objectFit="cover"
                    />
                </Box>
                <Box mr={5}>
                    <HStack
                     spacing={{ base: 2, md: 8 }}
                     fontSize={{ base: "xs", md: "lg" }}
                      >
                        <Link href="/" fontSize="lg">Home</Link>
                        <Link href="#about" fontSize="lg">About</Link>                   
                        <Link href="#Projuct" fontSize="lg">Projects</Link>
                        <Link href="#contact" fontSize="lg">Contact</Link>

                    </HStack>                          
                </Box>                
            </HStack>
        </dev>
    );
}

export default Navbar;