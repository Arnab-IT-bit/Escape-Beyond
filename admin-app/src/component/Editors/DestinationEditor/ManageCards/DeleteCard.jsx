import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'
import React from 'react'

export default function DeleteCard({
    open,
    onDelete,
    onClose,
}) {
  return (
    <Dialog open =  {open} onClose = {onClose} >
        <DialogTitle>
            Delete Card
        </DialogTitle>
        <DialogContent>
            Are you sure to delete this Card
        </DialogContent>
        <DialogActions>
            <Button variant='contained' color='error' onClick={onDelete}>
                Delete
            </Button>
            <Button onClick={onClose}>
                Close
            </Button>
        </DialogActions>

    </Dialog>
  )
}
