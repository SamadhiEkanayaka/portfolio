import React from 'react'
import { Box, List, ListItem, ListItemButton, ListItemText, Typography, IconButton, Divider } from '@mui/material'
import Letter from './Letter'
import { useNavigate, useLocation } from 'react-router-dom';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';

const Sidebar = () => {
    const navigate = useNavigate();

    const menuItems = [
        { text: "Home", path: "/" },
        { text: "About", path: "/aboutme" },
        { text: "Projects", path: "/projects" },
        { text: "Skills", path: "/skills" },
        { text: "Resume", path: "/resume" },
        { text: "Contact", path: "/contact" },
    ];

    const socialLinks = [
        { icon: <LinkedInIcon />, url: 'http://linkedin.com/in/samadhi-ekanayaka-0082ba265', label: 'LinkedIn' },
        { icon: <GitHubIcon />, url: 'https://github.com/SamadhiEkanayaka', label: 'GitHub' },
        { icon: <EmailIcon />, url: 'samadhiekanayaka221@gmail.com', label: 'Email' },
    ];


    return (
        <Box sx={{
            width: { xs: '100%', sm: 220 },
            height: "100vh",
            bgcolor: "background.paper",
            background: 'linear-gradient(to bottom, #121212, #1c1c1c)',
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            p: 2,
        }}>
            <Box sx={{
                display: "flex",
                flex: 1,
                flexDirection: "column",
                alignItems: "center",
                gap: 1,
                mt: '20%',
                textAlign: "center",
            }}>
                <Letter />
                <Typography variant="subtitle1" sx={{ mt: 1 }}>Samadhi </Typography>
                <Typography variant="caption" color="text.secondary">Software Engineer</Typography>

                <List>
                    {menuItems.map((item, index) => (
                        <React.Fragment key={index}>
                            <ListItem key={index} dissablePadding>
                                <ListItemButton
                                    onClick={() => navigate(item.path)}
                                    sx={{
                                        borderRadius: 1,
                                        '&:hover': { bgcolor: 'text.secondary', color: 'white', transition: 'all 0.2s ease-in-out' },
                                    }}
                                >
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>

                            {index < menuItems.contact && (
                                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', my: 0.5 }} />
                            )}

                        </React.Fragment>
                    )


                    )}
                </List>
                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

                <Box sx={{

                    display: 'flex',
                    gap: 1.5

                }}>
                    {socialLinks.map((social, index) => (<IconButton
                        key={index}
                        component="a"
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        sx={{
                            color: 'text.secondary',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                color: '#005478',
                                transform: 'translateY(-3px)',
                            }
                        }}
                    >
                        {social.icon}
                    </IconButton>
                    ))}

                </Box>


            </Box>
        </Box>
    )
}

export default Sidebar
