import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setFeedbackOpen } from '../store/uiSlice';

const FeedbackForm = () => {
  const dispatch = useDispatch();
  const open = useSelector(state => state.ui.feedbackOpen);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      // reset when opened
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    }
  }, [open]);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Name required';
    if (!email.trim()) errs.email = 'Email required';
    else {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email)) errs.email = 'Invalid email';
    }
    if (!message.trim()) errs.message = 'Message required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // demo: just alert — replace with API call if needed
    alert('Feedback submitted. Thank you!');
    // reset form
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    dispatch(setFeedbackOpen(false));
  };

  return (
    <Dialog open={open} onClose={() => dispatch(setFeedbackOpen(false))}>
      <DialogTitle>Feedback</DialogTitle>
      <form onSubmit={onSubmit}>
        <DialogContent sx={{ minWidth: 350 }}>
          <TextField
            autoFocus
            margin="dense"
            label="Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            margin="dense"
            label="Email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            margin="dense"
            label="Message"
            fullWidth
            multiline
            minRows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            error={!!errors.message}
            helperText={errors.message}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => dispatch(setFeedbackOpen(false))}>Cancel</Button>
          <Button type="submit" variant="contained">Submit</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default FeedbackForm;
