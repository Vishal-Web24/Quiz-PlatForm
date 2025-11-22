import { useNavigate } from 'react-router-dom';
import { Card, CardActionArea, CardContent, Grid, Stack, Typography } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import PageHeader from '../components/common/PageHeader';

const cards = [
  {
    title: 'Create New Quiz',
    description: 'Start crafting engaging quiz questions for your learners.',
    icon: <AddCircleIcon color="primary" sx={{ fontSize: 48 }} />,
    path: '/create',
  },
  {
    title: 'My Quizzes',
    description: 'Review, edit, and manage the questions you created.',
    icon: <ListAltIcon color="secondary" sx={{ fontSize: 48 }} />,
    path: '/my-quizzes',
  },
  {
    title: 'Play Quiz',
    description: 'Experience the quiz just like your learners will.',
    icon: <PlayCircleIcon color="success" sx={{ fontSize: 48 }} />,
    path: '/play',
  },
];

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Choose an action to continue building or playing quizzes."
      />
      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid item xs={12} sm={6} md={4} key={card.title}>
            <Card sx={{ borderRadius: 3 }}>
              <CardActionArea onClick={() => navigate(card.path)} sx={{ p: 3 }}>
                <CardContent>
                  <Stack spacing={2} alignItems="flex-start">
                    {card.icon}
                    <Typography variant="h6" fontWeight={700}>
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.description}
                    </Typography>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default HomePage;

