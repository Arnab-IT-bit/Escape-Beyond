import { Button, Dialog, DialogActions, DialogTitle } from '@mui/material'
import React from 'react'

export default function DeleteBlog({open, onClose, onDelete}) {
    
  return (
    <Dialog fullWidth open={open} onClose={onClose}>
        <DialogTitle>Are you sure to delete this blog?</DialogTitle>
        <DialogActions>
            <Button variant='contained' onClick={onClose} > Cancel </Button>
            <Button variant='contained' color='error' onClick={onDelete}>
                Delete
            </Button>
        </DialogActions>
    </Dialog>
  )
}
