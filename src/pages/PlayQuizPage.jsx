import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Stack, TextField } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import { setPlayerName, resetQuizResult } from '../store/playerReducer';
import ContentCard from '../components/common/ContentCard';

const PlayQuizPage = () => {
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleStart = (event) => {
    event.preventDefault();
    const trimmed = fullName.trim();
    if (trimmed.length < 5 || trimmed.length > 50) {
      setError('Full Name should be between 5 and 50 characters.');
      return;
    }
    dispatch(setPlayerName(trimmed));
    dispatch(resetQuizResult());
    navigate('/quiz');
  };

  return (
    <>
      <PageHeader title="Play Quiz" subtitle="Enter your full name to begin the quiz experience." />
      <Box component="form" onSubmit={handleStart}>
        <ContentCard sx={{ maxWidth: 520 }}>
          <Stack spacing={3}>
            <TextField
              label="Full Name"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                setError('');
              }}
              helperText={error || 'The name will appear on the quiz navbar.'}
              error={Boolean(error)}
              fullWidth
            />
            <Button type="submit" size="large" variant="contained">
              Start Quiz
            </Button>
          </Stack>
        </ContentCard>
      </Box>
    </>
  );
};

export default PlayQuizPage;

