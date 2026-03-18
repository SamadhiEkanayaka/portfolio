import React from 'react';
import { Box, Typography } from '@mui/material';

const techSkills = [
  { name: 'React',       icon: '⚛',  bg: 'rgba(97,218,251,0.12)'  },
  { name: 'Node.js',     icon: '🟩', bg: 'rgba(104,178,68,0.12)'  },
  { name: 'TypeScript',  icon: 'TS', bg: 'rgba(49,120,198,0.12)'  },
  { name: 'MongoDB',     icon: '🍃', bg: 'rgba(77,179,61,0.12)'   },
  { name: 'Material UI', icon: '🎨', bg: 'rgba(0,188,212,0.12)'   },
  { name: 'Firebase',    icon: '🔥', bg: 'rgba(255,160,0,0.12)'   },
  { name: 'REST APIs',   icon: '🔗', bg: 'rgba(150,150,150,0.12)' },
  { name: 'CSS / SCSS',  icon: '🎀', bg: 'rgba(214,66,203,0.10)'  },
];

const softSkills = [
  'Problem Solving', 'Team Collaboration', 'Clear Communication',
  'Attention to Detail', 'Time Management', 'Adaptability',
  'Creative Thinking', 'Ownership & Initiative', 'Continuous Learning',
  'User Empathy', 'Calm Under Pressure',
];

const tools = [
  { name: 'VS Code',      emoji: '💻' },
  { name: 'Git / GitHub', emoji: '🐙' },
  { name: 'Figma',        emoji: '✏️'  },
  { name: 'Postman',      emoji: '📮' },
  { name: 'Vercel',       emoji: '▲'  },
  { name: 'Netlify',      emoji: '🌐' },
  { name: 'Docker',       emoji: '🐳' },
  { name: 'Jira',         emoji: '📋' },
  { name: 'Notion',       emoji: '📓' },
  { name: 'Slack',        emoji: '💬' },
];

const SectionHeader = ({ icon, title }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: 2.5 }}>
    <Box
      sx={{
        width: 34, height: 34, borderRadius: '10px',
        background: 'rgba(0,188,212,0.1)',
        border: '1px solid rgba(0,188,212,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, flexShrink: 0,
      }}
    >
      {icon}
    </Box>
    <Typography sx={{ fontFamily: '"Syne", sans-serif', fontSize: 17, fontWeight: 700, color: '#e8e8e8' }}>
      {title}
    </Typography>
  </Box>
);

const TechnicalSkills = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6.5 }}>

    {/* ── Technical Skills ── */}
    <Box>
      <SectionHeader icon="⚡" title="Technical Skills" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 1.5 }}>
        {techSkills.map((skill) => (
          <Box
            key={skill.name}
            sx={{
              display: 'flex', alignItems: 'center', gap: '12px',
              p: '16px 18px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '14px',
              transition: 'all 0.22s',
              cursor: 'default',
              '&:hover': { borderColor: 'rgba(0,188,212,0.3)', background: 'rgba(0,188,212,0.05)', transform: 'translateY(-2px)' },
            }}
          >
            <Box
              sx={{
                width: 38, height: 38, borderRadius: '10px',
                background: skill.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 17, flexShrink: 0,
              }}
            >
              {skill.icon}
            </Box>
            <Typography sx={{ fontSize: 14, fontWeight: 500, color: '#e8e8e8' }}>
              {skill.name}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>

    {/* ── Soft Skills ── */}
    <Box>
      <SectionHeader icon="🧠" title="Soft Skills" />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
        {softSkills.map((s) => (
          <Box
            key={s}
            sx={{
              display: 'flex', alignItems: 'center', gap: '7px',
              px: '18px', py: '10px', borderRadius: '100px',
              border: '1px solid rgba(255,255,255,0.09)',
              background: 'rgba(255,255,255,0.03)',
              fontSize: 13, color: 'rgba(232,232,232,0.7)',
              cursor: 'default', transition: 'all 0.2s',
              '&:hover': { borderColor: 'rgba(0,188,212,0.4)', color: '#00bcd4', background: 'rgba(0,188,212,0.06)' },
            }}
          >
            <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: '#00bcd4', opacity: 0.7, flexShrink: 0 }} />
            {s}
          </Box>
        ))}
      </Box>
    </Box>

    {/* ── Tools & Platforms ── */}
    <Box>
      <SectionHeader icon="🛠️" title="Tools & Platforms" />
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 1.25 }}>
        {tools.map((t) => (
          <Box
            key={t.name}
            sx={{
              p: '18px 12px', textAlign: 'center',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '14px',
              cursor: 'default', transition: 'all 0.2s',
              '&:hover': { borderColor: 'rgba(0,188,212,0.3)', background: 'rgba(0,188,212,0.05)', transform: 'translateY(-3px)' },
            }}
          >
            <Typography sx={{ fontSize: 22, mb: 0.75 }}>{t.emoji}</Typography>
            <Typography sx={{ fontSize: 11, color: 'rgba(232,232,232,0.55)' }}>{t.name}</Typography>
          </Box>
        ))}
      </Box>
    </Box>

  </Box>
);

export default TechnicalSkills;