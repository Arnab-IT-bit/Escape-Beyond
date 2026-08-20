import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import React, { useState } from 'react'

export default function CreateBlog({open, onClose, onAdd}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [blogImage, setBlogImage] = useState(null);
    const handleSave = () => {
        onAdd({
            title,
            description,
            blogImage
        });
        setTitle(""); setDescription(""); setBlogImage("");
    }
  return (
    <Dialog fullWidth open = {open} onClose={onClose} >
        <DialogTitle> Add Blog</DialogTitle>
        <DialogContent>
            <TextField fullWidth variant='outlined' label='Title' margin='normal' value={title} onChange={(e) => setTitle(e.target.value)} />
            <TextField
            fullWidth
            variant='outlined'
            label='Description'
            margin='normal'
            multiline
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            />
            <Button 
            variant="outlined"
            component="label"
            sx={{ mt: 2 }}
            >
                Set Image
                <input hidden type='file' onChange={(e) => setBlogImage(e.target.files[0])}/>
            </Button>
            {
                blogImage && <p>Selected File: {blogImage.name}</p>
            }
        </DialogContent>
        <DialogActions>
            <Button variant='outlined' onClick={onClose} >
                Cancel
            </Button>
            <Button variant='outlined' onClick={handleSave} >
                Create
            </Button>
        </DialogActions>


    </Dialog>
  )
}
