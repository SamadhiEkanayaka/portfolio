import React from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import VisibilityIcon from '@mui/icons-material/Visibility';

const ProjectCard = ({ 
  title, 
  description, 
  image, 
  techStack = [], 
  repositoryUrl, 
  
}) => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #121212 0%, #1e1e1e 100%)',
        borderRadius: 4,
        p: 4,
        border: '1px solid rgba(255, 255, 255, 0.1)',
        maxWidth: 600,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 10px 30px rgba(0,188,212,0.1)',
        },
      }}
    >

      <Box
        sx={{
          width: '100%',
          height: { xs: 180, md: 230 },
          borderRadius: 3,
          overflow: 'hidden',
          mb: 3,
          border: '1px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        <Box
          component="img"
          src={image}
          alt={title}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>

      <Typography
        variant="h5"
        sx={{
          color: '#fff',
          fontWeight: 600,
          mb: 1,
          fontSize: { xs: '20px', md: '22px' },
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: 'rgba(255,255,255,0.8)',
          mb: 3,
          lineHeight: 1.6,
        }}
      >
        {description}
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {techStack.map((tech, index) => (
          <Chip
            key={index}
            label={tech}
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.08)',
              borderRadius: '6px',
              fontSize: '12px',
            }}
          />
        ))}
      </Box>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Button
          variant="outlined"
          startIcon={<GitHubIcon />}
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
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
          Repository
        </Button>

        <Button
          variant="contained"
          startIcon={<VisibilityIcon />}
          //href={moreUrl}
          target="_blank"
          rel="noopener noreferrer"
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
          View More
        </Button>
      </Box>

    </Box>
  );
};

export default ProjectCard;
