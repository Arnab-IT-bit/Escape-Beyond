import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'

export default function EditCard({
    open,
    onClose,
    card,
    onSave
}) {
    
    const [heading, setHeading] = useState(card?.heading || "");
    const [desc, setDesc] = useState( card?.desc || "");
    const [image, setImage] = useState(card?.image || null);
    const [originalData, setOriginalData] = useState({
        heading: "",
        desc : "",
        image: null
    })

    const handleSubmit = () => {
        const data = ({
            ...card,
            heading,
            desc,
            image
        })
        console.log("sending", data);
        onSave(data)
        setOriginalData({heading, desc, image})
    }
    useEffect(() => {
  if (card) {
    setHeading(card.heading || "");
    setDesc(card.desc || "");
    setImage(card.image || null);

    setOriginalData({
        heading : card.heading || "",
        desc: card.desc || "",
        image:card.image || null
    })
  }
}, [card]);


const isChanged = heading !== originalData.heading || desc !== originalData.desc || image !== originalData.image
  return (

    
    <Dialog
    
    open={open}
    onClose={onClose}
    fullWidth
    
    >
        <DialogTitle>Edit Card</DialogTitle>
        <DialogContent>
            <TextField 
                fullWidth
                label = "Title"
                margin='normal'
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
            />
            <TextField
                fullWidth
                label = "Description"
                multiline
                rows={3}
                margin='normal'
                value={desc}
                onChange={((e) => setDesc(e.target.value))}
            />
            <Button
            variant='outlined'
            component = 'label'
            sx={{mt:2}}
            >
                Change Image
                <input hidden type = "file" onChange={(e) => setImage(e.target.files[0])} />
            </Button>

        </DialogContent>
        <DialogActions>
            <Button onClick={onClose}>
                Cancel
            </Button>
            <Button variant='contained' onClick={handleSubmit} disabled={!isChanged}>
                save
            </Button>
        </DialogActions>

    </Dialog>
  )
}
