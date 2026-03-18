import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import ProjectCard from '../componenets/ProjectCard';

const projectsData = [
  {
    id: 1,
    title: 'E-commerce Platform',
    badge: 'E-commerce',
    description: 'A clean, focused checkout UI for an e-commerce platform. Designed to reduce friction and maximize conversions through clear layout and trust-building elements.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    repositoryUrl: 'https://github.com/yourusername/ecommerce-project',
    demoUrl: 'https://demo.yoursite.com',
  },
  {
    id: 2,
    title: 'Task Management App',
    badge: 'Productivity',
    description: 'A modern task management application with drag-and-drop functionality, real-time updates, and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop',
    techStack: ['React', 'Firebase', 'Material UI'],
    repositoryUrl: 'https://github.com/yourusername/task-manager',
    demoUrl: 'https://demo.yoursite.com/tasks',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    badge: 'Design',
    description: 'A stunning personal portfolio website with smooth animations, dark mode support, and responsive design. Features project showcases and contact forms.',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop',
    techStack: ['React', 'MUI', 'Framer Motion'],
    repositoryUrl: 'https://github.com/yourusername/portfolio',
    demoUrl: 'https://yourportfolio.com',
  },
  {
    id: 4,
    title: 'Weather Dashboard',
    badge: 'Dashboard',
    description: 'Real-time weather tracking application with beautiful visualizations, 7-day forecasts, and location-based predictions using multiple weather APIs.',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=500&fit=crop',
    techStack: ['React', 'OpenWeather API', 'Chart.js'],
    repositoryUrl: 'https://github.com/yourusername/weather-app',
    demoUrl: 'https://demo.yoursite.com/weather',
  },
];

const Projects = () => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 10 }}>
      <Container maxWidth="lg">

        {/* Eyebrow */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ width: 24, height: 1.5, bgcolor: '#00bcd4' }} />
          <Typography sx={{ fontSize: 11, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#00bcd4', fontWeight: 500 }}>
            Portfolio
          </Typography>
        </Box>

        {/* Heading */}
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
          My Projects
        </Typography>

        <Typography sx={{ fontSize: 16, color: 'rgba(232,232,232,0.5)', fontWeight: 300, mb: 6, maxWidth: 560 }}>
          Here are some of my projects showcasing my skills in web development, design, and problem-solving.
        </Typography>

        {/* Divider */}
        <Box sx={{ height: 1, background: 'linear-gradient(to right, rgba(0,188,212,0.3), rgba(0,84,120,0.2), transparent)', mb: 5 }} />

        {/* Cards grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2.5,
          }}
        >
          {projectsData.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </Box>

      </Container>
    </Box>
  );
};

export default Projects;

// import React from 'react';
// import { Box, Typography, Container, Grid } from '@mui/material';
// import ProjectCard from '../componenets/ProjectCard';

// const Projects = () => {
//   const projectsData = [
//     {
//       id: 1,
//       title: "E-commerce Platform",
//       description: "A clean, focused checkout UI for an e-commerce platform. Designed to reduce friction and maximize conversions through clear layout, validation, and trust-building elements.",
//       image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
//       repositoryUrl: "https://github.com/yourusername/ecommerce-project",
//       demoUrl: "https://demo.yoursite.com"
//     },
//     {
//       id: 2,
//       title: "Task Management App",
//       description: "A modern task management application with drag-and-drop functionality, real-time updates, and team collaboration features. Built with React and Firebase.",
//       image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop",
//       repositoryUrl: "https://github.com/yourusername/task-manager",
//       demoUrl: "https://demo.yoursite.com/tasks"
//     },
//     {
//       id: 3,
//       title: "Portfolio Website",
//       description: "A stunning personal portfolio website with smooth animations, dark mode support, and responsive design. Features project showcases, blog integration, and contact forms.",
//       image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
//       repositoryUrl: "https://github.com/yourusername/portfolio",
//       demoUrl: "https://yourportfolio.com"
//     },
//     {
//       id: 4,
//       title: "Weather Dashboard",
//       description: "Real-time weather tracking application with beautiful visualizations, 7-day forecasts, and location-based predictions. Integrates multiple weather APIs for accurate data.",
//       image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=500&fit=crop",
//       repositoryUrl: "https://github.com/yourusername/weather-app",
//       demoUrl: "https://demo.yoursite.com/weather"
//     }
//   ];

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         bgcolor: 'background.default',
//         py: 8,
//       }}
//     >
//       <Container maxWidth="lg">
//         <Box sx={{ mb: 6, textAlign: 'center' }}>
//           <Typography
//             variant="h2"
//             sx={{
//               fontSize: { xs: '36px', md: '48px' },
//               fontWeight: 700,
//               mb: 2,
//               background: 'linear-gradient(135deg, #ffffff 0%, #005478 100%)',
//               WebkitBackgroundClip: 'text',
//               WebkitTextFillColor: 'transparent',
//             }}
//           >
//             My Projects
//           </Typography>
//           <Typography
//             variant="body1"
//             sx={{
//               color: 'text.secondary',
//               fontSize: { xs: '16px', md: '18px' },
//               maxWidth: '600px',
//               mx: 'auto'
//             }}
//           >
//             Here are some of my projects showcasing my skills in web development, 
//             design, and problem-solving.
//           </Typography>
//         </Box>

//         <Grid >
//           {projectsData.map((project) => (
//             <Grid item xs={12} sm={6} md={4} key={project.id}>
//               <ProjectCard
//                 title={project.title}
//                 description={project.description}
//                 image={project.image}
//                 repositoryUrl={project.repositoryUrl}
//                 demoUrl={project.demoUrl}
//               />
//             </Grid>
//           ))}
//         </Grid>
//       </Container>
//     </Box>
//   );
// };

// export default Projects;