import React from 'react';
import { Box, Typography, Container, Chip, Button } from '@mui/material';
import profileImage from '../assets/samadhi.jpeg';

const AboutMe = () => {
  const skills = ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Material UI', 'Firebase', 'REST APIs', 'Git'];

  const stats = [
    { number: '3+', label: 'Years Exp.' },
    { number: '20+', label: 'Projects' },
    { number: '10+', label: 'Happy Clients' },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 10 }}>
      <Container maxWidth="lg">

        {/* Tag */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ width: 24, height: 1.5, bgcolor: '#00bcd4' }} />
          <Typography sx={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#00bcd4', fontWeight: 500 }}>
            About Me
          </Typography>
        </Box>

        {/* Heading */}
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '38px', md: '56px' },
            fontWeight: 800,
            lineHeight: 1.05,
            mb: 5,
            background: 'linear-gradient(135deg, #ffffff 30%, #005478 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Crafting digital<br />experiences that matter
        </Typography>

        {/* Divider */}
        <Box
          sx={{
            height: 1,
            background: 'linear-gradient(to right, rgba(0,188,212,0.4), rgba(0,84,120,0.2), transparent)',
            mb: 6,
          }}
        />

        {/* Main Grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 6 }}>

          {/* Left: Avatar */}
          <Box sx={{ position: 'relative' }}>
            {/* Corner accents */}
            <Box sx={{ position: 'absolute', top: -8, left: -8, width: 40, height: 40, borderTop: '2px solid #00bcd4', borderLeft: '2px solid #00bcd4', borderRadius: '4px 0 0 0', zIndex: 1 }} />
            <Box sx={{ position: 'absolute', bottom: -8, right: -8, width: 40, height: 40, borderBottom: '2px solid #005478', borderRight: '2px solid #005478', borderRadius: '0 0 4px 0', zIndex: 1 }} />

            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '4/5',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid rgba(0,188,212,0.2)',
                '&:hover img': { filter: 'grayscale(0%)' },
              }}
            >
              <Box
                component="img"
src={profileImage}                alt="Profile"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(20%)', transition: 'filter 0.4s ease', display: 'block' }}
              />
              {/* Gradient overlay */}
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,84,120,0.55) 0%, transparent 55%)', pointerEvents: 'none' }} />

              {/* Available badge */}
              <Box
                sx={{
                  position: 'absolute', bottom: 20, left: 20,
                  background: 'rgba(10,10,10,0.85)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(0,188,212,0.3)',
                  borderRadius: '12px',
                  px: 2, py: 1.25,
                  display: 'flex', alignItems: 'center', gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 8, height: 8, borderRadius: '50%', bgcolor: '#00bcd4',
                    '@keyframes pulse': {
                      '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                      '50%': { opacity: 0.5, transform: 'scale(0.8)' },
                    },
                    animation: 'pulse 2s infinite',
                  }}
                />
                <Typography sx={{ fontSize: 13, color: '#e8e8e8' }}>Available for work</Typography>
              </Box>
            </Box>
          </Box>

          {/* Right: Content */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5, pt: 1 }}>

            {/* Bio */}
            <Typography sx={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(232,232,232,0.75)', fontWeight: 300 }}>
              Hi, I'm <Box component="span" sx={{ color: '#e8e8e8', fontWeight: 500 }}>Samadhi Ekanayaka</Box> — a passionate{' '}
              <Box component="span" sx={{ color: '#e8e8e8', fontWeight: 500 }}>Full-Stack Developer</Box> based in Colombo, Sri Lanka.
              I love turning complex problems into clean, intuitive digital solutions.
            </Typography>
            <Typography sx={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(232,232,232,0.75)', fontWeight: 300 }}>
              With <Box component="span" sx={{ color: '#e8e8e8', fontWeight: 500 }}>3+ years of experience</Box>, I specialise in React, Node.js,
              and modern UI design. I care deeply about{' '}
              <Box component="span" sx={{ color: '#e8e8e8', fontWeight: 500 }}>performance, accessibility, and craft</Box>.
            </Typography>

            {/* Stats */}
            <Box
              sx={{
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px', overflow: 'hidden',
              }}
            >
              {stats.map((stat, i) => (
                <Box
                  key={i}
                  sx={{
                    py: 2.25, px: 2, textAlign: 'center',
                    bgcolor: 'rgba(255,255,255,0.02)',
                    borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    transition: 'background 0.2s',
                    '&:hover': { bgcolor: 'rgba(0,188,212,0.05)' },
                  }}
                >
                  <Typography sx={{ fontSize: 26, fontWeight: 700, color: '#fff', lineHeight: 1, mb: 0.5 }}>
                    {stat.number.replace('+', '')}<Box component="span" sx={{ color: '#00bcd4' }}>+</Box>
                  </Typography>
                  <Typography sx={{ fontSize: 11, color: 'rgba(232,232,232,0.4)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Skills */}
            <Box>
              <Typography sx={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(232,232,232,0.35)', mb: 1.5, fontWeight: 500 }}>
                Tech Stack
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {skills.map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    size="small"
                    sx={{
                      borderRadius: '100px',
                      fontSize: 13,
                      height: 30,
                      border: '1px solid rgba(255,255,255,0.1)',
                      bgcolor: 'rgba(255,255,255,0.04)',
                      color: 'rgba(232,232,232,0.7)',
                      transition: 'all 0.2s',
                      '&:hover': { borderColor: 'rgba(0,188,212,0.5)', color: '#00bcd4', bgcolor: 'rgba(0,188,212,0.06)' },
                    }}
                  />
                ))}
              </Box>
            </Box>

            {/* CTA */}
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                href="#contact"
                sx={{ borderRadius: '100px', px: 3.5, py: 1.25, bgcolor: '#005478', textTransform: 'none', fontSize: 14, fontWeight: 500, '&:hover': { bgcolor: '#0097a7', transform: 'translateY(-1px)' }, transition: 'all 0.2s' }}
              >
                Get in touch
              </Button>
              <Button
                variant="outlined"
                href="/resume.pdf"
                sx={{ borderRadius: '100px', px: 3.5, py: 1.25, borderColor: 'rgba(0,188,212,0.4)', color: '#00bcd4', textTransform: 'none', fontSize: 14, fontWeight: 500, '&:hover': { borderColor: '#00bcd4', bgcolor: 'rgba(0,188,212,0.08)', transform: 'translateY(-1px)' }, transition: 'all 0.2s' }}
              >
                Download CV
              </Button>
            </Box>

          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutMe;