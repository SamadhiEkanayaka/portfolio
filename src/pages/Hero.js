import React from 'react';
import { Typography, Box, Button, Stack } from '@mui/material';
import profileImage from '../assets/samadhi.jpeg';

const Hero = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 3, md: 8 },
        py: 6,
        background: 'linear-gradient(135deg, #0b0b0b 0%, #1c1c1c 100%)',
        color: 'white',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column-reverse', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1200px',
          width: '100%',
          gap: { xs: 4, md: 10 },
        }}
      >

        <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
          

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '42px', md: '58px' },
              fontWeight: 700,
              lineHeight: 1.2,
              mb: 1,
            }}
          >
            Hi, I'm <span style={{ color: '#00bcd4' }}>Samadhi</span>
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: '28px', md: '36px' },
              fontWeight: 500,
              color: '#cfd8dc',
              mb: 3,
            }}
          >
            Software Engineer
          </Typography>

          <Typography
            sx={{
              color: '#b0bec5',
              fontSize: '16px',
              maxWidth: '600px',
              lineHeight: 1.7,
              mb: 4,
            }}
          >
            Passionate about crafting elegant, efficient, and scalable web
            applications. I specialize in building modern front-end interfaces
            with React and integrating smart backend solutions. I love solving
            real-world problems through clean code and creative design.
          </Typography>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent={{ xs: 'center', md: 'flex-start' }}
          >
            <Button
              variant="contained"
              sx={{
                bgcolor: '#005478',
                color: 'white',
                px: 4,
                py: 1,
                borderRadius: '25px',
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: 600,
                '&:hover': {
                  bgcolor: '#0097a7',
                },
              }}
            >
              Download Resume
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderColor: '#00bcd4',
                color: '#00bcd4',
                px: 4,
                py: 1,
                borderRadius: '25px',
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: 600,
                '&:hover': {
                  bgcolor: 'rgba(0,188,212,0.1)',
                  borderColor: '#0097a7',
                },
              }}
            >
              Contact Me
            </Button>
          </Stack>
        </Box>

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              width: { xs: '260px', md: '340px' },
              height: { xs: '260px', md: '340px' },
              borderRadius: '50%',
              position: 'relative',
              overflow: 'hidden',
              border: '4px solid #00bcd4',
              boxShadow: '0 0 40px rgba(0, 188, 212, 0.3)',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          >
            <Box
              component="img"
              src={profileImage}
              alt="Samadhi"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;
