import './App.css';
import { createTheme, CssBaseline, ThemeProvider, Box } from '@mui/material';
import Sidebar from './componenets/Sidebar';
import AboutMe from './pages/AboutMe';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Hero from './pages/Hero';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#121212",
      paper: "#1c1c1c"
    },
    primary: {
      main: "#00FFC6"
    },
    secondary: {
      main: "#FF0066",
    },
    text: {
      primary: "#ffffff",
      secondary: "#aaaaaa",
    },
  },

  typography: {
    fontFamily: ["Poppins", "sans-serif"].join(","),
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: "flex" }}>
          <Sidebar />
          <Box sx={{ flexGrow: 1, p: 3 }}>
            <Routes>
              <Route path="/" element={<Hero/>} />
              <Route path="/aboutme" element={<AboutMe />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Box>

        </Box>
      </Router>

    </ThemeProvider>
  );
}

export default App;
