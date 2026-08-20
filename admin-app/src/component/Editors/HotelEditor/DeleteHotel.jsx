import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from '@mui/material';

export default function DeleteHotel({
  open,
  setOpen,
  hotelName,
  handleDelete
}) {

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
       BackdropProps={{
        sx: {
            backgroundColor: "rgba(0,0,0,0.2)"
        }
    }}
       PaperProps={{
        sx: {
            boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
        border: "1px solid #E5E7EB",
        borderRadius: "16px"
        }
    }}
    >
      <DialogTitle >
        Delete Hotel
      </DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete{" "}
          
        </Typography>
            <h2 style={{fontSize:"20px"}}>{hotelName} { " "}?</h2> 
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={handleClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          color="error"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
