import { AppBar, Toolbar, Typography, Stack, Button, Box } from '@mui/material';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'My Quiz', path: '/my-quizzes' },
  { label: 'Play Quiz', path: '/play' },
];

const linkStyles = ({ isActive }) => ({
  color: isActive ? '#fff' : '#E0E0E0',
  textDecoration: 'none',
  fontWeight: 600,
  padding: '6px 12px',
  borderRadius: 8,
  backgroundColor: isActive ? 'rgba(255,255,255,0.18)' : 'transparent',
  transition: 'background-color 0.2s ease',
});

const Navbar = () => {
  const navigate = useNavigate();
  const { fullName } = useSelector((state) => state.player);

  return (
    <AppBar position="sticky" color="primary" elevation={2}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: 3 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          
          <Typography variant="h6" component="div" fontWeight={700}>
            Quiz Platform
          </Typography>
        </Stack>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} alignItems={{ xs: 'flex-start', md: 'center' }}>
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} style={linkStyles}>
              {item.label}
            </NavLink>
          ))}
        </Stack>

        <Stack direction="row" spacing={2} alignItems="center">
          <Box>
            <Typography variant="body2" color="rgba(255,255,255,0.8)">
              Player
            </Typography>
            <Typography variant="subtitle2" fontWeight={600}>
              {fullName || 'Guest'}
            </Typography>
          </Box>
          
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

