import { Button, Dialog, DialogContent } from '@mui/material'
import React from 'react'

export default function ViewCard({open, close, title, desc}) {
  return (
    <Dialog fullWidth open = {open} onClose={close} >

        <DialogContent>
            <h2 style={{
                fontWeight:500,
                fontSize:20,
                padding:"10px"
            }} >{title}</h2>
            <p style={{
                padding:"10px"
            }} >{desc}</p>
            <Button onClick={close} variant="outlined"
  sx={{
    backgroundColor: "#FEF2F2",
    borderColor: "#DC2626",
    color: "#DC2626",
    fontWeight: 600,
    margin:"10px",
    "&:hover": {
      backgroundColor: "#FEE2E2",
      borderColor: "#B91C1C",
    },
  }} >
                Close
            </Button>
        </DialogContent>

    </Dialog>
  )
}
