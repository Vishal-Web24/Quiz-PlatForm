import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import './App.css';
import AppLayout from './components/layout/AppLayout.jsx';
import HomePage from './pages/HomePage';
import CreateQuizPage from './pages/CreateQuizPage.jsx';
import MyQuizPage from './pages/MyQuizPage';
import PlayQuizPage from './pages/PlayQuizPage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';

import theme from './theme.js';
import { hydrateQuestions } from './store/questionReducer';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrateQuestions());
  }, [dispatch]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateQuizPage />} />
          <Route path="/my-quizzes" element={<MyQuizPage />} />
          <Route path="/play" element={<PlayQuizPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/results" element={<ResultPage />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </ThemeProvider>
  );
};

export default App;
