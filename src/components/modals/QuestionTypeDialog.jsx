import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from '@mui/material';

const options = [
  { value: 'mcq-single', label: 'MCQ (single correct)' },
  { value: 'mcq-multi', label: 'MCQ (multi correct)' },
  { value: 'short-answer', label: 'Short Answer (2 words)' },
  { value: 'description', label: 'Description (2-4 sentences)' },
];

const QuestionTypeDialog = ({ open, value, onChange, onClose }) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    <DialogTitle>Select Question Type</DialogTitle>
    <DialogContent>
      <FormControl>
        <RadioGroup value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => (
            <FormControlLabel key={option.value} value={option.value} control={<Radio />} label={option.label} />
          ))}
        </RadioGroup>
      </FormControl>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Close</Button>
    </DialogActions>
  </Dialog>
);

export default QuestionTypeDialog;

