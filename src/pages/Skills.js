import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import TechnicalSkills from '../componenets/TechnicalSkills';

const Skills = () => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 10 }}>
      <Container maxWidth="lg">

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ width: 24, height: 1.5, bgcolor: '#00bcd4' }} />
          <Typography sx={{ fontSize: 11, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#00bcd4', fontWeight: 500 }}>
            My Skills
          </Typography>
        </Box>

        <Typography
          variant="h2"
          sx={{
            fontFamily: '"Syne", sans-serif',
            fontSize: { xs: '36px', md: '54px' },
            fontWeight: 800, lineHeight: 1.06, mb: 1.5,
            background: 'linear-gradient(135deg, #ffffff 30%, #005478 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}
        >
          What I bring<br />to the table
        </Typography>

        <Typography sx={{ fontSize: 16, color: 'rgba(232,232,232,0.5)', fontWeight: 300, mb: 6, maxWidth: 500 }}>
          A snapshot of the technologies, tools, and capabilities I use to build great products.
        </Typography>

        <Box sx={{ height: 1, background: 'linear-gradient(to right, rgba(0,188,212,0.3), rgba(0,84,120,0.2), transparent)', mb: 6.5 }} />

        <TechnicalSkills />
      </Container>
    </Box>
  );
};

export default Skills;