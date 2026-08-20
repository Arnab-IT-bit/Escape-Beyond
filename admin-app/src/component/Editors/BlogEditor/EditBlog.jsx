import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'

export default function EditBlog({open, onClose, onSave, selectedBlog}) {
    const [title, setTitle] = useState(selectedBlog?.title || "");
    const [description, setDescription] = useState(selectedBlog?.description || "");
    const [blogImage, setBlogImage] = useState(selectedBlog?.bannerImage || null);
    const [originalBlog, setOriginalBlog] = useState({
        title: "",
        description: "",
        blogImage:null
    })


    const handleSubmit = () => {
        const data = ({...selectedBlog ,title, description, blogImage})
        onSave(data)
        setOriginalBlog({
            title,
            description,
            blogImage,
        });

    }
    useEffect(() => {
        if(selectedBlog) {
            setTitle(selectedBlog.title || "")
            setDescription(selectedBlog.description || "")
            setBlogImage(selectedBlog.blogImage || null)

            setOriginalBlog({
                title: selectedBlog.title || "",
                description: selectedBlog.description || "",
                blogImage: selectedBlog.blogImage || null
            })
        }
    },[selectedBlog])

    const isChanged = title !== originalBlog.title || description !== originalBlog.description || blogImage !== originalBlog.blogImage
  return (
    <Dialog fullWidth open = {open} onClose={onClose}>
        <DialogTitle> Edit Your Blog</DialogTitle>
        <DialogContent>
            <TextField 
            fullWidth
            variant='outlined'
            label='Title'
            margin='normal'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />
            <TextField 
            fullWidth
            variant='outlined'
            label='Descriprion'
            multiline
            rows={3}
            margin='normal'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            />
            <Button variant='outlined' variant="outlined"
            component="label"
            sx={{ mt: 2 }}>
                Change Image
                <input hidden type="file" onChange={(e) => setBlogImage(e.target.files[0])} />
            </Button>
            
        </DialogContent>
        <DialogActions>
            <Button onClick={onClose} >Cancel</Button>
            <Button onClick={handleSubmit} disabled = {!isChanged} >Save Changes</Button>
        </DialogActions>
    </Dialog>
  )
}
