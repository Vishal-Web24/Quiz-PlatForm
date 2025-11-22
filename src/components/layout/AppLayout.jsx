import { Box, Container } from '@mui/material';
import Navbar from './Navbar';

const AppLayout = ({ children }) => (
  <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
    <Navbar />
    <Container maxWidth="lg" sx={{ pt: 4, pb: 8 }}>
      {children}
    </Container>
  </Box>
);

export default AppLayout;

