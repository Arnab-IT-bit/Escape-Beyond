import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import { styled } from "@mui/material/styles";

export const StyledDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiPaper-root": {
        width: "850px",
        maxWidth: "95%",
        borderRadius: "28px",
        padding: theme.spacing(1),
        overflow: "hidden",
        boxShadow:
            "0 25px 60px rgba(15, 23, 42, 0.18)"
    }
}));

export const StyledTitle = styled("div")({
    fontSize: "28px",
    fontWeight: 700,
    textAlign: "center",
    padding: "24px 24px 10px",
    color: "#1E293B",
    fontFamily: '"Cormorant Garamond", serif',
});

export const FormContainer = styled("div")({
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    paddingTop: "10px"
});

export const StyledTextField = styled(TextField)({
    "& .MuiOutlinedInput-root": {
        borderRadius: "14px",
        backgroundColor: "#F8FAFC",

        "& fieldset": {
            borderColor: "#CBD5E1"
        },

        "&:hover fieldset": {
            borderColor: "#2563EB"
        },

        "&.Mui-focused fieldset": {
            borderColor: "#2563EB",
            borderWidth: "2px"
        }
    },

    "& .MuiInputLabel-root.Mui-focused": {
        color: "#2563EB"
    }
});

export const CancelButton = styled(Button)({
    borderRadius: "12px",
    padding: "10px 24px",
    textTransform: "none",
    fontWeight: 600,
    border: "1px solid #EF4444",
    color: "#EF4444",

    "&:hover": {
        borderColor: "#DC2626",
        backgroundColor: "#FEF2F2"
    }
});

export const UpdateButton = styled(Button)({
    borderRadius: "12px",
    padding: "10px 24px",
    textTransform: "none",
    fontWeight: 600,
    background:
        "linear-gradient(135deg, #2563EB, #1D4ED8)",

    "&:hover": {
        background:
            "linear-gradient(135deg, #1D4ED8, #1E40AF)"
    }
});

// images 
export const ImageContainer = styled(Box)({
    display: "flex",
    flexWrap: "wrap",
    gap: "18px",
    marginTop: "12px",
    marginBottom: "25px"
});
export const ImageCard = styled(Box)({
    position: "relative",
    width: "170px",
    height: "120px",
    borderRadius: "18px",
    overflow: "hidden",
    border: "1px solid #E2E8F0",
    backgroundColor: "#FFFFFF",
    transition: "all 0.3s ease",

    "&:hover": {
        transform: "translateY(-4px)",
        boxShadow:
            "0 12px 25px rgba(37,99,235,0.15)"
    }
});
export const PreviewImage = styled("img")({
    width: "100%",
    height: "100%",
    objectFit: "cover",
});
export const DeleteImageButton = styled(IconButton)({
    position: "absolute",
    top: "10px",
    right: "10px",
    width: "38px",
    height: "38px",
    backgroundColor: "rgba(255,255,255,0.95)",
    color: "#DC2626",
    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",

    "&:hover": {
        backgroundColor: "#FEE2E2",
        color: "#B91C1C",
        transform: "scale(1.05)"
    }
});

export const ImageSectionTitle = styled(Typography)({
    fontSize: "22px",
    fontWeight: 700,
    color: "#1E293B",
    marginTop: "10px",
    marginBottom: "18px",
    fontFamily: '"Cormorant Garamond", serif',
});
export const UploadContainer = styled(Box)({
    border: "2px dashed #2563EB",
    borderRadius: "18px",
    padding: "15px",
    backgroundColor: "#EFF6FF",
    textAlign: "center",
    cursor: "pointer",
    transition: "all .3s ease",

    "&:hover": {
        backgroundColor: "#DBEAFE",
        borderColor: "#1D4ED8"
    }
});

export default function HotelEditor({open, setOpen,  hotelData, handleUpdate}) {
    /* Image handleing */
    const [removedImages, setRemovedImages] = useState([]);
    const [newImage, setNewImage] = useState([]);
    const [previewImage, setPreviewImages] = useState([]);

    // use dissable function
    const initialState = {
        name: hotelData?.name || "",
        address: hotelData?.location?.address || "",
        city: hotelData?.location?.city || "",
        offer: hotelData?.offer || "",
        description: hotelData?.description || "",
        newPrice: hotelData?.newPrice || "",
       
    }
    const [originalData, setOriginalData] = useState(initialState)

    const [formData, setFormData] = useState(initialState);

    useEffect(() => {
        if (hotelData) {
            setPreviewImages(hotelData?.images || [])
            const data = {
                name: hotelData.name || "",
                address: hotelData?.location?.address || "",
                city: hotelData?.location?.city || "",
                offer: hotelData.offer || "",
                description: hotelData.description || "",
                newPrice: hotelData.newPrice || "",
                
            }
            setFormData(data);
            setOriginalData(data)
        }}, [hotelData]);

        const isChanged = JSON.stringify(formData) !== JSON.stringify(originalData)


    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name] : e.target.value
        }))
    }
    // Image that user want to delete
    const handleRemoveImages = (image) => {
        setRemovedImages((prev) => [...prev, image])
        setPreviewImages(prev => prev.filter(img => img != image))
    }
    
    // add new Image
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files)
        setNewImage((prev) => [...prev, ...files])

        const previews = files.map(
            file => URL.createObjectURL(file)
        );

        setPreviewImages(prev => [
            ...prev,
            ...previews
        ]);
    }

    // create form data
    const handleSubmit = () => {
        const fd = new FormData();

        Object.entries(formData)
            .forEach(([key,value]) => {
                fd.append(key,value);
            });

        fd.append(
            "removedImages",
            JSON.stringify(
                removedImages
            )
        );

        newImage.forEach(file => {
            fd.append(
                "images",
                file
            );
        });

        handleUpdate(fd);
        console.log("hotelData =", hotelData);
console.log("location =", hotelData?.location);
console.log("formData =", formData);
    }

    
  return (
<StyledDialog open={open} onClose={() => setOpen(false)}>
    <StyledTitle>
        Update Hotel Details
    </StyledTitle>

    <DialogContent>
        <FormContainer>

            <StyledTextField
                label="Hotel Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                fullWidth
            />

            <StyledTextField
                label="Address"
                name="address"
                value={formData?.address}
                onChange={handleChange}
                fullWidth
            />

            <StyledTextField
                label="City"
                name="city"
                value={formData?.city}
                onChange={handleChange}
                fullWidth
            />

            <StyledTextField
                label="Offer"
                name="offer"
                value={formData.offer}
                onChange={handleChange}
                fullWidth
            />

            <StyledTextField
                label="Price"
                name="newPrice"
                value={formData.newPrice}
                onChange={handleChange}
                fullWidth
            />

            

            <StyledTextField
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={4}
                fullWidth
            />

        </FormContainer>
        <ImageSectionTitle>
        Hotel Images
        </ImageSectionTitle>
        <ImageContainer>
            {previewImage.map((image, index) => (
                <ImageCard key={index}>
                    <PreviewImage
                        src={
                            image.startsWith("/uploads")
                                ? `http://localhost:5000${image}`
                                : image
                        }
                    />

                    <DeleteImageButton
                        onClick={() => handleRemoveImages(image)}
                    >
                        <DeleteOutlinedIcon/>
                    </DeleteImageButton>
                </ImageCard>
            ))}
        </ImageContainer>
            <UploadContainer component="label">
            + Add New Images

            <input
                hidden
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
            />
        </UploadContainer>

    </DialogContent>


    




    <DialogActions sx={{ padding: "20px" }}>
        <CancelButton onClick={() => setOpen(false)}>
            Cancel
        </CancelButton>

        <UpdateButton
            variant="contained"
            onClick={handleSubmit}
            disabled={!isChanged}
        >
            Update Hotel
        </UpdateButton>
    </DialogActions>
</StyledDialog>
  )
}
