import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Button, Container, Stack, Text } from '@chakra-ui/react';
import { EditIcon, ArrowForwardIcon } from '@chakra-ui/icons';

function Landing() {
  return (
    <Container maxW="2xl" marginTop="3rem" centerContent>
      <Box padding="5" marginBlockEnd={5}>
        <Text fontSize="3xl" paddingBlockEnd={5}>
          Real-time chat app built with React, Chakra UI, and WebSockets.
        </Text>
      </Box>
      <Box>
        <Stack
          direction={{ base: 'column', md: 'row' }}
          spacing={4}
          align="center"
        >
          <Link to="register" style={{ width: '100%' }}>
            <Button
              size="lg"
              w={{ base: '100%', md: 'auto' }}
              leftIcon={<EditIcon />}
              colorScheme="teal"
              variant="solid"
            >
              Register
            </Button>
          </Link>

          <Link to="login" style={{ width: '100%' }}>
            <Button
              size="lg"
              w={{ base: '100%', md: 'auto' }}
              rightIcon={<ArrowForwardIcon />}
              colorScheme="teal"
              variant="outline"
            >
              Login
            </Button>
          </Link>
        </Stack>
      </Box>
    </Container>
  );
}

export default Landing;
