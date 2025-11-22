import { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardContent, Chip, Radio, RadioGroup, Stack, Typography, FormControlLabel } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import { setQuizResult } from '../store/playerReducer';

const QuizPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const questions = useSelector((state) => state.questions.items);
  const activePlayer = useSelector((state) => state.player.fullName);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const playableQuestions = useMemo(() => questions.filter((question) => question.status === 'active').slice(0, 10), [questions]);

  if (playableQuestions.length === 0) {
    return (
      <>
        <PageHeader title="Quiz" subtitle="No active questions available to play." />
        <Typography variant="body1" mb={2}>
          Activate questions from the My Quiz page or create new ones to start playing.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/create')}>
          Create Questions
        </Button>
      </>
    );
  }

  const currentQuestion = playableQuestions[currentIndex];
  const totalQuestions = playableQuestions.length;

  const handleAnswerChange = (event) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: Number(event.target.value),
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    let score = 0;
    playableQuestions.forEach((question) => {
      if (answers[question.id] === question.correctAnswerIndex) {
        score += 1;
      }
    });

    dispatch(
      setQuizResult({
        score,
        total: totalQuestions,
        completedAt: new Date().toISOString(),
      })
    );
    navigate('/results');
  };

  const selectedAnswer = answers[currentQuestion.id];
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return (
    <>
      <PageHeader
        title="Play Quiz"
        subtitle={`Answer the questions below. ${activePlayer ? `Good luck, ${activePlayer}!` : ''}`}
      />
      <Stack spacing={3}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Stack spacing={3}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={700}>
                  {currentQuestion.title}
                </Typography>
                <Chip label={`Question ${currentIndex + 1} of ${totalQuestions}`} color="primary" />
              </Stack>
              <Typography variant="body1" color="text.secondary">
                {currentQuestion.question}
              </Typography>
              <RadioGroup value={selectedAnswer !== undefined ? String(selectedAnswer) : ''} onChange={handleAnswerChange}>
                {currentQuestion.options.map((option, index) => (
                  <FormControlLabel
                    key={index}
                    value={String(index)}
                    control={<Radio />}
                    label={option}
                    sx={{
                      border: '1px solid',
                      borderColor: selectedAnswer === index ? 'primary.main' : 'grey.300',
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                      mb: 1,
                      bgcolor: selectedAnswer === index ? 'primary.light' : 'transparent',
                    }}
                  />
                ))}
              </RadioGroup>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between">
                <Button variant="outlined" onClick={handlePrevious} disabled={currentIndex === 0}>
                  Previous
                </Button>
                {!isLastQuestion ? (
                  <Button variant="contained" onClick={handleNext} disabled={selectedAnswer === undefined}>
                    Next Question
                  </Button>
                ) : (
                  <Button variant="contained" color="secondary" onClick={handleSubmit} disabled={selectedAnswer === undefined}>
                    Submit Quiz
                  </Button>
                )}
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </>
  );
};

export default QuizPage;

