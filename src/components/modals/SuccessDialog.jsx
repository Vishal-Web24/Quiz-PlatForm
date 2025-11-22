import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

const SuccessDialog = ({ open, onClose, onPrimary, primaryLabel, secondaryLabel }) => (
  <Dialog open={open} onClose={onClose}>
    <DialogTitle>Question created successfully</DialogTitle>
    <DialogContent>
      <DialogContentText>Questions have been saved to your quiz library.</DialogContentText>
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button onClick={onClose} variant="text">
        {secondaryLabel}
      </Button>
      <Button onClick={onPrimary} variant="contained">
        {primaryLabel}
      </Button>
    </DialogActions>
  </Dialog>
);

export default SuccessDialog;

