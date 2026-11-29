import { HStack,Link,Box,Heading,Text, Image } from "@chakra-ui/react";
import logo from "../assets/logo.png"

function Navbar() {
    return(
        <dev>
            <HStack justify="space-between" w="100%" bg="#163A5F" textColor={"white"} p={2}>
                <Box ml={5}>
                    <Image
                        src= {logo}
                        alt="Umar Logo"
                        boxSize="45px"
                        borderRadius="full"
                        objectFit="cover"
                    />
                </Box>
                <Box mr={5}>
                    <HStack spacing={8}>
                        <Link href="/" fontSize="lg">Home</Link>
                        <Link href="/projects" fontSize="lg">Projects</Link>
                        <Link href="/contact" fontSize="lg">Contact</Link>  
                        <Link href="/about" fontSize="lg">About</Link>
                    </HStack>                          
                </Box>                
            </HStack>
        </dev>
    );
}

export default Navbar;