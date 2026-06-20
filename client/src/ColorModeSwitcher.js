import React from 'react';
import {
  useColorMode,
  useColorModeValue,
  IconButton,
} from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';

export const ColorModeSwitcher = (props) => {
  const { toggleColorMode } = useColorMode();

  const text = useColorModeValue('dark', 'light');
  const SwitchIcon = useColorModeValue(FaMoon, FaSun);

  const iconColor = useColorModeValue('gray.700', 'yellow.300');
  const hoverBg = useColorModeValue('gray.100', 'whiteAlpha.200');

  return (
    <IconButton
      size="md"
      fontSize="lg"
      aria-label={`Switch to ${text} mode`}
      variant="ghost"
      onClick={toggleColorMode}
      icon={<SwitchIcon />}
      color={iconColor}
      _hover={{ bg: hoverBg }}
      {...props}
    />
  );
};