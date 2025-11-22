import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  Button,
  Chip,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  FormControlLabel,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import QuizIcon from '@mui/icons-material/Quiz';
import PageHeader from '../components/common/PageHeader';
import ConfirmDialog from '../components/modals/ConfirmDialog';
import EditQuestionDialog from '../components/modals/EditQuestionDialog';
import { deleteQuestion, setQuestionStatus, updateQuestion } from '../store/questionReducer';

const MyQuizPage = () => {
  const questions = useSelector((state) => state.questions.items);
  const dispatch = useDispatch();
  const [editQuestion, setEditQuestion] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleStatusChange = (question, value) => {
    if (value !== 'active' && value !== 'inactive') return;
    dispatch(setQuestionStatus(question.id, value));
  };

  const handleEditSave = (updatedQuestion) => {
    if (!updatedQuestion) return;
    const trimmedTitle = updatedQuestion.title.trim();
    const trimmedQuestion = updatedQuestion.question.trim();
    if (trimmedTitle.length < 10 || trimmedTitle.length > 30) {
      alert('Title should be between 10 and 30 characters.');
      return;
    }
    if (trimmedQuestion.length < 10 || trimmedQuestion.length > 200) {
      alert('Question should be between 10 and 200 characters.');
      return;
    }
    if (!updatedQuestion.options || updatedQuestion.options.length < 2) {
      alert('Atleast two option required to save question');
      return;
    }
    if (updatedQuestion.correctAnswerIndex === '' || Number.isNaN(updatedQuestion.correctAnswerIndex)) {
      alert('Select a correct answer.');
      return;
    }
    const { id, ...rest } = updatedQuestion;
    dispatch(
      updateQuestion(id, {
        ...rest,
        title: trimmedTitle,
        question: trimmedQuestion,
      })
    );
    setEditQuestion(null);
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    dispatch(deleteQuestion(confirmDelete.id));
    setConfirmDelete(null);
  };

  return (
    <>
      <PageHeader title="My Quizzes" subtitle="Manage all the questions you have created." />

      {questions.length === 0 ? (
        <Stack alignItems="center" spacing={2}>
          <Typography variant="h6">No questions available.</Typography>
          <Typography variant="body2" color="text.secondary">
            Create new questions to see them listed here.
          </Typography>
        </Stack>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {questions.map((question) => (
                <TableRow key={question.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar sx={{ bgcolor: 'primary.light' }}>
                        <QuizIcon />
                      </Avatar>
                      <Stack spacing={0.5}>
                        <Button onClick={() => setEditQuestion(question)} sx={{ textTransform: 'none', textAlign: 'left' }}>
                          <Typography variant="subtitle1" fontWeight={600}>
                            {question.title}
                          </Typography>
                        </Button>
                        <Typography variant="body2" color="text.secondary">
                          {(question.question || '').length > 80
                            ? `${(question.question || '').slice(0, 80)}...`
                            : question.question || ''}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <RadioGroup
                      row
                      value={question.status}
                      onChange={(event) => handleStatusChange(question, event.target.value)}
                    >
                      <FormControlLabel value="active" control={<Radio />} label="Active" />
                      <FormControlLabel value="inactive" control={<Radio />} label="Inactive" />
                    </RadioGroup>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={question.createdAt ? new Date(question.createdAt).toLocaleDateString() : 'N/A'}
                      color="secondary"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Button startIcon={<EditIcon />} onClick={() => setEditQuestion(question)}>
                        Edit
                      </Button>
                      <Button
                        startIcon={<DeleteIcon />}
                        color="error"
                        onClick={() => setConfirmDelete(question)}
                      >
                        Delete
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <EditQuestionDialog
        open={Boolean(editQuestion)}
        question={editQuestion}
        onClose={() => setEditQuestion(null)}
        onSave={handleEditSave}
      />

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title="Delete Question"
        description="Are you sure you want to delete this question? This action cannot be undone."
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
      />
    </>
  );
};

export default MyQuizPage;

