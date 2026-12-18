import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import SidebarLeft from '../components/layout/SidebarLeft';

const TEAM_MEMBERS = [
  {
    name: 'Satyesh Dwivedi',
    rollNo: '2415001442',
    role: 'Project Leader, Testing & Presentation',
    summary: 'Assisted in testing, API validation, and preparation of project documentation.',
  },
  {
    name: 'Nikhil Baghel',
    rollNo: '2415001026',
    role: 'Backend Developer',
    summary: 'Led system design, backend development, integration, and testing of the project.',
  },
  {
    name: 'Varun Pal',
    rollNo: '2415001754',
    role: 'Frontend Developer',
    summary: 'Worked on UI development, component design, and Redux state management.',
  },
];

const TECH_FRONTEND = ['React.js', 'Material-UI', 'CSS3', 'React Router DOM', 'Redux Toolkit', 'Axios'];
const TECH_BACKEND = ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API', 'JWT Authentication'];

const AboutPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '260px 1fr' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <SidebarLeft />
        </Box>

        <Stack spacing={2.5}>
          <Card>
            <CardContent sx={{ p: 3.5 }}>
              <Typography variant="overline" color="primary" fontWeight={800}>
                Academic MERN Stack Project
              </Typography>
              <Typography variant="h4" className="gradient-text" gutterBottom>
                SocioConnect – Social Media Web Application
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                A self-contained, full-stack social networking web application demonstrating modern
                frontend-backend integration using React, Redux, Material-UI, Node.js, Express.js,
                MongoDB, and JWT authentication.
              </Typography>

              <Divider sx={{ my: 2.5 }} />

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="space-between">
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    SUBMITTED TO
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={700}>
                    Dr. Praveen Mittal
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Associate Professor · Department of CEA
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={700}>
                    SYSTEM PIPELINE
                  </Typography>
                  <Paper variant="outlined" sx={{ px: 2, py: 1, mt: 0.5, borderRadius: 2 }}>
                    <Typography variant="body2" fontWeight={600}>
                      User → React Frontend → REST API → Express/Node.js → MongoDB
                    </Typography>
                  </Paper>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: 3.5 }}>
              <Typography variant="h6" fontWeight={800} gutterBottom>
                Project Team
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                  gap: 2,
                  mt: 1.5,
                }}
              >
                {TEAM_MEMBERS.map((member) => (
                  <Paper key={member.rollNo} variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
                    <Typography variant="subtitle1" fontWeight={800}>
                      {member.name}
                    </Typography>
                    <Typography variant="caption" color="primary" fontWeight={700} display="block">
                      Roll No. {member.rollNo}
                    </Typography>
                    <Typography variant="body2" fontWeight={600} sx={{ mt: 1 }}>
                      {member.role}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                      {member.summary}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: 3.5 }}>
              <Typography variant="h6" fontWeight={800} gutterBottom>
                Technologies Used
              </Typography>
              <Stack spacing={2} sx={{ mt: 1.5 }}>
                <Box>
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                    Frontend
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {TECH_FRONTEND.map((tech) => (
                      <Chip key={tech} label={tech} color="primary" variant="outlined" />
                    ))}
                  </Stack>
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                    Backend & Database
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {TECH_BACKEND.map((tech) => (
                      <Chip key={tech} label={tech} color="secondary" variant="outlined" />
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Container>
  );
};

export default AboutPage;
