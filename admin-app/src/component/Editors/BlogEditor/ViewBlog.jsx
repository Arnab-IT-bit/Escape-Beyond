import { Button, Dialog, DialogActions, DialogContent } from '@mui/material'
import React from 'react'

export default function ViewBlog({open, onClose, selectedBlog}) {
  return (
    <Dialog fullWidth open= {open} onClose={onClose}>
        <DialogContent>
            <h2  style={{
                fontWeight:500,
                fontSize:20,
                padding:"10px"
            }}>{selectedBlog?.title}</h2>

            <p style={{ padding:"10px"}}>{selectedBlog?.description}</p>

        </DialogContent>
        <DialogActions>
            <Button onClick={onClose} sx={{
                backgroundColor: "#FEF2F2",
                borderColor: "#DC2626",
                color: "#DC2626",
                fontWeight: 600,
                margin:"10px",
                "&:hover": {
                backgroundColor: "#FEE2E2",
                borderColor: "#B91C1C",
                },
            }}>
                Close
            </Button>
        </DialogActions>
    </Dialog>
  )
}
