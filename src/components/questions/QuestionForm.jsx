import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const QuestionForm = ({ index, data, errors = {}, onChange, onRemove }) => {
  const [isAddingOption, setIsAddingOption] = useState(false);
  const [optionDraft, setOptionDraft] = useState('');

  const handleFieldChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const handleOptionAdd = () => {
    if (!optionDraft.trim()) {
      return;
    }
    onChange({ ...data, options: [...data.options, optionDraft.trim()] });
    setOptionDraft('');
    setIsAddingOption(false);
  };

  const handleOptionDelete = (indexToDelete) => {
    const updatedOptions = data.options.filter((_, optionIndex) => optionIndex !== indexToDelete);
    let nextCorrect = data.correctAnswerIndex;
    if (indexToDelete === data.correctAnswerIndex) {
      nextCorrect = '';
    } else if (indexToDelete < data.correctAnswerIndex) {
      nextCorrect = data.correctAnswerIndex - 1;
    }
    onChange({ ...data, options: updatedOptions, correctAnswerIndex: nextCorrect });
  };

  return (
    <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
      <CardHeader
        title={
          <Typography variant="h6" fontWeight={700}>
            MCQ Question {index + 1}
          </Typography>
        }
        action={
          index > 0 && (
            <Button color="error" onClick={onRemove}>
              Remove
            </Button>
          )
        }
      />
      <CardContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Title"
              name="title"
              value={data.title}
              onChange={(event) => handleFieldChange('title', event.target.value)}
              fullWidth
              helperText={errors.title}
              error={Boolean(errors.title)}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label="Question"
              name="question"
              value={data.question}
              onChange={(event) => handleFieldChange('question', event.target.value)}
              fullWidth
              helperText={errors.question}
              error={Boolean(errors.question)}
            />
          </Grid>
          <Grid item xs={12}>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="subtitle1" fontWeight={600}>
                  Options
                </Typography>
                <Button
                  startIcon={<AddIcon />}
                  variant="outlined"
                  onClick={() => setIsAddingOption((prev) => !prev)}
                >
                  Add Option
                </Button>
              </Stack>

              {isAddingOption && (
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                  <TextField
                    label="Option value"
                    value={optionDraft}
                    onChange={(event) => setOptionDraft(event.target.value)}
                    fullWidth
                  />
                  <Button variant="contained" onClick={handleOptionAdd}>
                    Save
                  </Button>
                  <Button variant="text" onClick={() => setIsAddingOption(false)}>
                    Cancel
                  </Button>
                </Stack>
              )}

              <Stack spacing={1}>
                {data.options.map((option, optionIndex) => (
                  <Box
                    key={`${data.id}-option-${optionIndex}`}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    <TextField fullWidth value={option} disabled />
                    <IconButton color="error" onClick={() => handleOptionDelete(optionIndex)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                ))}
              </Stack>
              {errors.options && (
                <Typography variant="caption" color="error">
                  {errors.options}
                </Typography>
              )}
            </Stack>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Correct Answer"
              value={data.correctAnswerIndex === '' ? '' : data.correctAnswerIndex}
              onChange={(event) => handleFieldChange('correctAnswerIndex', Number(event.target.value))}
              helperText={errors.correctAnswerIndex}
              error={Boolean(errors.correctAnswerIndex)}
              disabled={data.options.length === 0}
            >
              {data.options.map((_, optionIndex) => (
                <MenuItem key={optionIndex} value={optionIndex}>
                  Option {optionIndex + 1}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default QuestionForm;

