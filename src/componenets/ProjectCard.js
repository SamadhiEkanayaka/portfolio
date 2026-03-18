import React from 'react';
import { Box, Typography } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityIcon from '@mui/icons-material/Visibility';

const ProjectCard = ({ title, badge, description, image, techStack = [], repositoryUrl, demoUrl }) => {
  return (
    <Box
      sx={{
        display: 'flex', flexDirection: 'column',
        background: 'linear-gradient(135deg, #121212 0%, #1a1a1a 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px', overflow: 'hidden',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 16px 40px rgba(0,188,212,0.1)',
          borderColor: 'rgba(0,188,212,0.2)',
        },
      }}
    >
      {/* Image */}
      <Box sx={{ position: 'relative', width: '100%', height: 200, overflow: 'hidden' }}>
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.4s ease',
            '.MuiBox-root:hover &': { transform: 'scale(1.05)' },
          }}
        />
        {/* Gradient overlay */}
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(18,18,18,0.7) 0%, transparent 50%)', pointerEvents: 'none' }} />
        {/* Badge */}
        {badge && (
          <Box
            sx={{
              position: 'absolute', top: 12, left: 12,
              px: '12px', py: '4px', borderRadius: '100px',
              fontSize: 11, fontWeight: 500,
              background: 'rgba(0,188,212,0.15)',
              border: '1px solid rgba(0,188,212,0.3)',
              color: '#00bcd4',
              backdropFilter: 'blur(4px)',
            }}
          >
            {badge}
          </Box>
        )}
      </Box>

      {/* Body */}
      <Box sx={{ p: '22px', display: 'flex', flexDirection: 'column', gap: 1.5, flex: 1 }}>
        <Typography sx={{ fontFamily: '"Syne", sans-serif', fontSize: 18, fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: 13, color: 'rgba(232,232,232,0.6)', lineHeight: 1.65, fontWeight: 300, flex: 1 }}>
          {description}
        </Typography>

        {/* Tech tags */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {techStack.map((tag) => (
            <Box
              key={tag}
              sx={{
                fontSize: 11, px: '10px', py: '3px', borderRadius: '100px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(232,232,232,0.5)',
              }}
            >
              {tag}
            </Box>
          ))}
        </Box>

        {/* Action buttons */}
        <Box sx={{ display: 'flex', gap: 1.25, pt: 0.5 }}>
          <Box
            component="a"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              py: '10px', borderRadius: '100px',
              border: '1px solid rgba(0,188,212,0.4)', background: 'transparent',
              color: '#00bcd4', fontSize: 13, fontWeight: 500, textDecoration: 'none',
              transition: 'all 0.2s',
              '&:hover': { background: 'rgba(0,188,212,0.1)' },
            }}
          >
            <GitHubIcon sx={{ fontSize: 15 }} /> Repository
          </Box>
          <Box
            component="a"
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              py: '10px', borderRadius: '100px',
              border: 'none', background: '#005478',
              color: '#fff', fontSize: 13, fontWeight: 500, textDecoration: 'none',
              transition: 'all 0.2s',
              '&:hover': { background: '#0097a7' },
            }}
          >
            <VisibilityIcon sx={{ fontSize: 15 }} /> View More
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectCard;