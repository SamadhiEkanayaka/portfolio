


// src/pages/Contact.jsx
import React, { useState } from 'react';
import { Box, Typography, Container, TextField, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';

const contactInfo = [
  { icon: '✉️', label: 'Email',    value: 'samadhiekanayaka221@gmail.com',   href: 'mailto:samadhiekanayaka221@gmail.com' },
  { icon: '📞', label: 'Phone',    value: '+94 71 099 0377',      href: 'tel:+94710990377' },
  { icon: '📍', label: 'Location', value: 'Colombo, Sri Lanka',   href: null },
];

const socials = [
  { icon: <GitHubIcon />,   href: 'https://github.com/SamadhiEkanayaka' },
  { icon: <LinkedInIcon />, href: 'https://linkedin.com/in/yourusername' },
];

const subjects = ['Freelance Project', 'Full-time Opportunity', 'Collaboration', 'Just saying hi'];

const inputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '10px',
    fontSize: 14,
    color: '#e8e8e8',
    fontFamily: '"DM Sans", sans-serif',
    background: 'rgba(255,255,255,0.04)',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.09)' },
    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.18)' },
    '&.Mui-focused fieldset': { borderColor: 'rgba(0,188,212,0.45)', borderWidth: 1 },
  },
  '& .MuiInputBase-input': { color: '#e8e8e8' },
  '& .MuiInputBase-input::placeholder': { color: 'rgba(232,232,232,0.2)', opacity: 1 },
  '& .MuiInputLabel-root': { color: 'rgba(232,232,232,0.35)', fontSize: 12, letterSpacing: '1px', textTransform: 'uppercase' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#00bcd4' },
  '& .MuiSelect-icon': { color: 'rgba(232,232,232,0.4)' },
};

const Contact = () => {
  const [form, setForm] = useState({ fname: '', lname: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.fname || !form.email || !form.message) return;
    setSent(true);
    setForm({ fname: '', lname: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 10 }}>
      <Container maxWidth="lg">

        {/* Eyebrow */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ width: 24, height: 1.5, bgcolor: '#00bcd4' }} />
          <Typography sx={{ fontSize: 11, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#00bcd4', fontWeight: 500 }}>
            Contact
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
          Let's work<br />together
        </Typography>

        <Typography sx={{ fontSize: 16, color: 'rgba(232,232,232,0.5)', fontWeight: 300, mb: 6, maxWidth: 500 }}>
          Have a project in mind or just want to say hi? My inbox is always open.
        </Typography>

        {/* Divider */}
        <Box sx={{ height: 1, background: 'linear-gradient(to right, rgba(0,188,212,0.3), rgba(0,84,120,0.2), transparent)', mb: 6.5 }} />

        {/* Main grid */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.5fr' }, gap: { xs: 6, md: 7 }, alignItems: 'start' }}>

          {/* ── Left: info ── */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            <Typography sx={{ fontSize: 15, color: 'rgba(232,232,232,0.65)', lineHeight: 1.75, fontWeight: 300 }}>
              I'm currently{' '}
              <Box component="span" sx={{ color: '#e8e8e8', fontWeight: 500 }}>open to new opportunities</Box>
              {' '}— freelance projects, full-time roles, or just an interesting conversation about tech and design.
            </Typography>

            {/* Contact items */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {contactInfo.map(({ icon, label, value, href }) => (
                <Box
                  key={label}
                  component={href ? 'a' : 'div'}
                  href={href || undefined}
                  sx={{
                    display: 'flex', alignItems: 'center', gap: '14px',
                    p: '14px 18px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                    '&:hover': { borderColor: 'rgba(0,188,212,0.3)', background: 'rgba(0,188,212,0.05)', transform: 'translateX(4px)' },
                  }}
                >
                  <Box
                    sx={{
                      width: 36, height: 36, borderRadius: '10px',
                      background: 'rgba(0,188,212,0.1)',
                      border: '1px solid rgba(0,188,212,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 16, flexShrink: 0,
                    }}
                  >
                    {icon}
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: 11, color: 'rgba(232,232,232,0.35)', textTransform: 'uppercase', letterSpacing: '1.5px', mb: 0.25 }}>
                      {label}
                    </Typography>
                    <Typography sx={{ fontSize: 14, color: '#e8e8e8' }}>{value}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Socials */}
            <Box>
              <Typography sx={{ fontSize: 11, color: 'rgba(232,232,232,0.35)', textTransform: 'uppercase', letterSpacing: '1.5px', mb: 1.5 }}>
                Find me on
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.25 }}>
                {socials.map(({ icon, label, href }) => (
                  <Box
                    key={label}
                    component="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    sx={{
                      width: 40, height: 40, borderRadius: '10px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 18, textDecoration: 'none',
                      transition: 'all 0.2s',
                      '&:hover': { borderColor: 'rgba(0,188,212,0.4)', background: 'rgba(0,188,212,0.08)', transform: 'translateY(-2px)' },
                    }}
                  >
                    {icon}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* ── Right: form ── */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

            {/* Name row */}
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <TextField name="fname" label="First name" placeholder="Samadhi" value={form.fname} onChange={handleChange} fullWidth sx={inputSx} />
              <TextField name="lname" label="Last name"  placeholder="Ekanayaka"  value={form.lname} onChange={handleChange} fullWidth sx={inputSx} />
            </Box>

            <TextField name="email" label="Email address" value={form.email} onChange={handleChange} fullWidth sx={inputSx} />

            {/* Subject select */}
            <FormControl fullWidth sx={inputSx}>
              <InputLabel>Subject</InputLabel>
              <Select
                name="subject"
                value={form.subject}
                label="Subject"
                onChange={handleChange}
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.08)', '& .MuiMenuItem-root': { color: '#e8e8e8', fontSize: 14, '&:hover': { bgcolor: 'rgba(0,188,212,0.08)' }, '&.Mui-selected': { bgcolor: 'rgba(0,188,212,0.12)' } } } } }}
              >
                {subjects.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
            </FormControl>

            <TextField
              name="message" label="Message"
              placeholder="Tell me about your project or idea…"
              value={form.message} onChange={handleChange}
              multiline minRows={5} fullWidth sx={inputSx}
            />

            {/* Success message */}
            {sent && (
              <Box
                sx={{
                  display: 'flex', alignItems: 'center', gap: 1.25,
                  p: '14px 18px',
                  background: 'rgba(0,188,212,0.08)',
                  border: '1px solid rgba(0,188,212,0.25)',
                  borderRadius: '12px',
                  fontSize: 14, color: '#00bcd4',
                }}
              >
                ✅ &nbsp; Message sent! I'll get back to you within 24 hours.
              </Box>
            )}

            {/* Submit */}
            <Box
              component="button"
              onClick={handleSubmit}
              sx={{
                display: 'flex', alignItems: 'center', gap: 1,
                px: '32px', py: '13px', borderRadius: '100px',
                bgcolor: '#005478', color: '#fff',
                fontSize: 15, fontWeight: 500,
                border: 'none', cursor: 'pointer',
                fontFamily: '"DM Sans", sans-serif',
                width: 'fit-content',
                transition: 'all 0.2s',
                '&:hover': { bgcolor: '#0097a7', transform: 'translateY(-1px)' },
                '&:active': { transform: 'scale(0.98)' },
              }}
            >
              Send Message <span style={{ fontSize: 18, lineHeight: 1 }}>→</span>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;