import React from 'react'
import { Box, List, ListItem, ListItemButton, ListItemText, Typography } from '@mui/material'
import Letter from './Letter'
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { text: "About", path: "/" },
        { text: "Projects", path: "/projects" },
        { text: "Skills", path: "/skills" },
        { text: "Resume", path: "/resume" },
        { text: "Contact", path: "/contact" },
    ];

    const isActive = (path) => location.pathname === path;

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
                textAlign: "center",
            }}>
                <Letter />
                <Typography variant="subtitle1" sx={{ mt: 1 }}>Samadhi </Typography>
                <Typography variant="caption" color="text.secondary">Software Engineer</Typography>

                <List>
                    {menuItems.map((item, index) =>
                        <ListItem key={index} dissablePadding>
                            <ListItemButton 
                                onClick={() => navigate(item.path)} 
                                sx={{
                                    // bgcolor: isActive(item.path) ? 'text.secondary' : 'transparent',
                                    // color: isActive(item.path) ? 'white' : 'text.secondary',
                                    // mb: 0.5
                                    borderRadius: 1,
                                    '&:hover': { bgcolor: 'text.secondary', color: 'white', transition: 'all 0.2s ease-in-out' },
                                    }}
                                    >
                                <ListItemText primary={item.text}>

                                </ListItemText>

                            </ListItemButton>

                        </ListItem>
                    )}
                </List>
            </Box>
        </Box>
    )
}

export default Sidebar
