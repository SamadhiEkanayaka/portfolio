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
        bgcolor: 'background.default', // ✅ consistent with other pages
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
        {/* ── Left: Text ── */}
        <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>

          {/* Eyebrow tag */}
          <Box
            sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1,
              mb: 2.5,
            }}
          >
            <Box sx={{ width: 24, height: 1.5, bgcolor: '#00bcd4' }} />
            <Typography sx={{ fontSize: 11, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#00bcd4', fontWeight: 500 }}>
              Available for work
            </Typography>
          </Box>

          {/* Name */}
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Syne", sans-serif', // ✅ matches other pages
              fontSize: { xs: '42px', md: '58px' },
              fontWeight: 800,
              lineHeight: 1.15,
              mb: 1,
              color: '#fff',
            }}
          >
            Hi, I'm{' '}
            <Box component="span" sx={{ color: '#00bcd4' }}>Samadhi</Box>
          </Typography>

          {/* Role */}
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Syne", sans-serif',
              fontSize: { xs: '22px', md: '28px' },
              fontWeight: 600,
              color: 'rgba(232,232,232,0.55)',
              mb: 3,
            }}
          >
            Software Engineer
          </Typography>

          {/* Bio */}
          <Typography
            sx={{
              color: 'rgba(232,232,232,0.65)',
              fontSize: '16px',
              maxWidth: '520px',
              lineHeight: 1.75,
              mb: 4,
              fontWeight: 300,
              mx: { xs: 'auto', md: 0 },
            }}
          >
            Passionate about crafting elegant, efficient, and scalable web
            applications. I specialise in building modern front-end interfaces
            with React and integrating smart backend solutions.
          </Typography>

          {/* Buttons */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            justifyContent={{ xs: 'center', md: 'flex-start' }}
          >
            <Button
              variant="contained"
              href="\Samadhi_CV.pdf.pdf"
              download
              sx={{
                bgcolor: '#005478',
                color: 'white',
                px: 4, py: 1.25,
                borderRadius: '25px',
                textTransform: 'none',
                fontSize: '15px',
                fontWeight: 500,
                '&:hover': { bgcolor: '#0097a7', transform: 'translateY(-1px)' },
                transition: 'all 0.2s',
              }}
            >
              Download Resume
            </Button>

            <Button
              variant="outlined"
              href="#contact"
              sx={{
                borderColor: 'rgba(0,188,212,0.4)',
                color: '#00bcd4',
                px: 4, py: 1.25,
                borderRadius: '25px',
                textTransform: 'none',
                fontSize: '15px',
                fontWeight: 500,
                '&:hover': {
                  bgcolor: 'rgba(0,188,212,0.08)',
                  borderColor: '#00bcd4',
                  transform: 'translateY(-1px)',
                },
                transition: 'all 0.2s',
              }}
            >
              Contact Me
            </Button>
          </Stack>
        </Box>

        {/* ── Right: Image ── */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Corner accents — matches About page */}
          <Box sx={{ position: 'absolute', top: -8, left: '10%', width: 40, height: 40, borderTop: '2px solid #00bcd4', borderLeft: '2px solid #00bcd4', borderRadius: '4px 0 0 0', zIndex: 1 }} />
          <Box sx={{ position: 'absolute', bottom: -8, right: '10%', width: 40, height: 40, borderBottom: '2px solid #005478', borderRight: '2px solid #005478', borderRadius: '0 0 4px 0', zIndex: 1 }} />

          <Box
            sx={{
              width: { xs: '260px', md: '340px' },
              height: { xs: '320px', md: '420px' },
              borderRadius: '20px', // ✅ matches About page style
              overflow: 'hidden',
              border: '1px solid rgba(0,188,212,0.25)',
              boxShadow: '0 0 40px rgba(0,188,212,0.12)',
              transition: 'transform 0.3s ease',
              '&:hover': { transform: 'scale(1.02)' },
            }}
          >
            <Box
              component="img"
              src={profileImage}
              alt="Samadhi"
              sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;