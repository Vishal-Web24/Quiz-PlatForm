import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import CelebrationIcon from '@mui/icons-material/Celebration';
import PageHeader from '../components/common/PageHeader';

const ResultPage = () => {
  const { fullName, lastResult } = useSelector((state) => state.player);
  const navigate = useNavigate();

  useEffect(() => {
    if (!lastResult) {
      navigate('/play', { replace: true });
    }
  }, [lastResult, navigate]);

  if (!lastResult) {
    return null;
  }

  const percentage = Math.round((lastResult.score / lastResult.total) * 100);

  return (
    <>
      <PageHeader title="Quiz Results" subtitle="Here is how you performed on the quiz." />
      <Card sx={{ maxWidth: 640, borderRadius: 3 }}>
        <CardContent>
          <Stack spacing={3} alignItems="center" textAlign="center">
            <CelebrationIcon color="primary" sx={{ fontSize: 64 }} />
            <Typography variant="h5" fontWeight={700}>
              Great job{fullName ? `, ${fullName}` : ''}!
            </Typography>
            <Typography variant="body1" color="text.secondary">
              You answered {lastResult.score} out of {lastResult.total} questions correctly.
            </Typography>
            <Box
              sx={{
                width: '100%',
                bgcolor: 'grey.200',
                borderRadius: 999,
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  width: `${percentage}%`,
                  bgcolor: percentage > 70 ? 'success.main' : 'warning.main',
                  height: 12,
                }}
              />
            </Box>
            <Typography variant="h4" fontWeight={700}>
              {percentage}%
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="outlined" onClick={() => navigate('/play')}>
                Play Again
              </Button>
              <Button variant="contained" onClick={() => navigate('/')}>
                Back to Home
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};

export default ResultPage;

