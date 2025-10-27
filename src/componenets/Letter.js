import React from 'react';
import { Box } from '@mui/material';

const Letter = ({ 
  letter = 'S', 
  primaryColor = '#005478', 
  secondaryColor = '#d8f5ff',
  size = { xs: '125px', md: '100px' }
}) => {
  return (
    <Box sx={{
      position: 'relative',
      width: size,
      height: size,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      
    }}>
      <Box
        sx={{
          position: 'absolute',
          fontSize: size,
          fontWeight: 900,
          fontFamily: 'Arial Black, sans-serif',
          color: secondaryColor,
          //textShadow: `0 20px 40px ${secondaryColor}66`,
          transform: 'translate(-4%, -6%)',
          zIndex: 1,
          userSelect: 'none',
        }}
      >
        {letter}
      </Box>
      
      <Box
        sx={{
          position: 'absolute',
          fontSize: size,
          fontWeight: 900,
          fontFamily: 'Arial Black, sans-serif',
          color: primaryColor,
          textShadow: `0 20px 60px ${primaryColor}80`,
          zIndex: 2,
          userSelect: 'none',
        }}
      >
        {letter}
      </Box>
    </Box>
  );
};

export default Letter;