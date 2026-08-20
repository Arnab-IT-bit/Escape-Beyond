import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import React, { useState } from 'react'

export default function CreateCard({
    open,
    onClose,
    onAdd
}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("")
    const [image, setImage] = useState(null)
    const handleAdd = () =>{
        onAdd({
            
            title,
            description,
            image,
            status
        });
        setTitle(""); setDescription(""); setImage(null);setStatus("");
    }
  return (
    <Dialog open = {open} onClose={onClose} fullWidth >
        <DialogTitle>
            Create a card
        </DialogTitle>
        <DialogContent>
  <TextField
    fullWidth
    label="Title"
    margin="normal"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <TextField
    fullWidth
    multiline
    rows={3}
    label="Description"
    margin="normal"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />
  <TextField 
  
  fullWidth
  label="Status"
  margin='normal'
  value={status}
  onChange={(e) => setStatus(e.target.value)}
  
  />

  <Button
    variant="outlined"
    component="label"
    sx={{ mt: 2 }}
  >
    Add Image
    <input
      hidden
      type="file"
      onChange={(e) => setImage(e.target.files[0])}
    />
  </Button>
  {image && (
  <p>
    Selected File: {image.name}
  </p>
)}
</DialogContent>
        <DialogActions>
            <Button onClick={onClose}>
                Cancel
            </Button>
            <Button
          variant="contained"
          onClick={handleAdd}
        >
          Add
        </Button>


        </DialogActions>
        
    </Dialog>
  )
}
