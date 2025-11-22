import { useEffect, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const EditQuestionDialog = ({ open, question, onClose, onSave }) => {
  const [form, setForm] = useState(question);
  const [newOption, setNewOption] = useState('');

  useEffect(() => {
    setForm(question);
  }, [question]);

  if (!form) {
    return null;
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleOptionUpdate = (index, value) => {
    setForm((prev) => {
      const options = [...prev.options];
      options[index] = value;
      return { ...prev, options };
    });
  };

  const addOption = () => {
    if (!newOption.trim()) return;
    setForm((prev) => ({ ...prev, options: [...prev.options, newOption.trim()] }));
    setNewOption('');
  };

  const deleteOption = (index) => {
    setForm((prev) => {
      const nextOptions = prev.options.filter((_, idx) => idx !== index);
      let nextCorrect = prev.correctAnswerIndex;
      if (prev.correctAnswerIndex === index) {
        nextCorrect = '';
      } else if (prev.correctAnswerIndex > index) {
        nextCorrect = prev.correctAnswerIndex - 1;
      }
      return { ...prev, options: nextOptions, correctAnswerIndex: nextCorrect };
    });
  };

  const handleSave = () => {
    onSave(form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Question</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <TextField label="Title" value={form.title} onChange={(event) => handleChange('title', event.target.value)} />
          <TextField
            label="Question"
            value={form.question}
            onChange={(event) => handleChange('question', event.target.value)}
            multiline
            minRows={2}
          />

          <Stack spacing={2}>
            {form.options.map((option, index) => (
              <Grid container spacing={1} key={index} alignItems="center">
                <Grid item xs={10}>
                  <TextField
                    fullWidth
                    label={`Option ${index + 1}`}
                    value={option}
                    onChange={(event) => handleOptionUpdate(index, event.target.value)}
                  />
                </Grid>
                <Grid item xs={2}>
                  <Button color="error" onClick={() => deleteOption(index)} startIcon={<DeleteIcon />}>
                    Delete
                  </Button>
                </Grid>
              </Grid>
            ))}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <TextField label="New option" value={newOption} onChange={(event) => setNewOption(event.target.value)} fullWidth />
              <Button onClick={addOption} variant="outlined">
                Add
              </Button>
            </Stack>
          </Stack>

          <TextField
            select
            label="Correct Answer"
            value={form.correctAnswerIndex === '' ? '' : form.correctAnswerIndex}
            onChange={(event) => handleChange('correctAnswerIndex', Number(event.target.value))}
            disabled={form.options.length === 0}
          >
            {form.options.map((_, index) => (
              <MenuItem key={index} value={index}>
                Option {index + 1}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditQuestionDialog;

