import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Chip,
  styled,
} from "@mui/material";
import axios from "axios";
import { createHotel } from "../apis/hotelApis";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import { useSnackbar } from "../component/Alearts/SnackbarContext";
import { useNavigate } from "react-router-dom";

export default function AddHotel() {
const {showSnackbar} = useSnackbar()
const navigate = useNavigate()
const initialHotelState = {
  name: "",
  city: "",
  address: "",
  description: "",
  oldPrice: "",
  newPrice: "",
  offer: "",
  
  amenities: "",
};
  const [hotelData, setHotelData] = useState(initialHotelState);

  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    setHotelData({
      ...hotelData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async(e) => {
   try {
     e.preventDefault();

    const formData = new FormData();

    Object.entries(hotelData).forEach(([key, value]) => {
      formData.append(key, value);
    });

    images.forEach((image) => {
      formData.append("images", image);
    });

    await createHotel(formData);
    setHotelData(initialHotelState);
    setImages([])
    
    showSnackbar("Hotel Created Successfully")
    navigate("/admin/hotels")
    

   } catch (error) {
        console.log(error)
   }
    
  };
/* image remove add funtionality */
const handleRemoveImage = (indexToRemove) => {
  setImages(
    images.filter((_, index) => index !== indexToRemove)
  );
};

  return (
    <AddHotelWrapper>
        <Box className="add-hotel-container">
      <Typography className="page-title">
        Add New Hotel
      </Typography>

      <Box
        component="form"
        className="hotel-form"
        onSubmit={handleSubmit}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Hotel Name"
              name="name"
              value={hotelData.name}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="City"
              name="city"
              value={hotelData?.location?.city}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Address"
              name="address"
              value={hotelData?.location?.address}
              onChange={handleChange}
            />
          </Grid>

          

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Old Price"
              name="oldPrice"
              type="number"
              value={hotelData.oldPrice}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="New Price"
              name="newPrice"
              type="number"
              value={hotelData.newPrice}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Offer (%)"
              name="offer"
              type="number"
              value={hotelData.offer}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Description"
              name="description"
              value={hotelData.description}
              onChange={handleChange}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Amenities"
              name="amenities"
              placeholder="Free Wifi, Pool, Parking"
              value={hotelData.amenities}
              onChange={handleChange}
              
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              component="label"
              variant="outlined"
            >
              Upload Images

              <input
                hidden
                multiple
                type="file"
                onChange={handleImageChange}
              />
            </Button>
          </Grid>

            {images.map((image, index) => (
            <Box
                key={index}
                className="preview-image-wrapper"
            >
                <img
                src={URL.createObjectURL(image)}
                alt="preview"
                className="preview-image"
                />

                <IconButton
                className="preview-remove-btn"
                onClick={() => handleRemoveImage(index)}
                sx={{border:"1px solid black"}}
                >
                <CloseIcon />
                </IconButton>
            </Box>
            ))}

          <Grid size={{ xs: 12 }}>
            <Button
              type="submit"
              variant="contained"
              className="submit-btn"
            >
              Create Hotel
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
    </AddHotelWrapper>
  );
}
const AddHotelWrapper = styled(Box)`
    .add-hotel-container {
  padding: 30px;
}

.page-title {
  font-family: "Cormorant Garamond", serif;
  font-size: 30px !important;
  font-weight: 700 !important;
  margin-bottom: 30px !important;
}

.hotel-form {
  background: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.08);
}

.image-preview-container {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.image-chip {
  margin-top: 10px;
}

.submit-btn {
  text-transform: none !important;
  padding: 10px 30px !important;
}
// image section
.preview-image-wrapper {
  position: relative;
  width: 120px;
  height: 100px;
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.preview-remove-btn {
  position: absolute !important;
  top: -10px;
  right: -10px;
  background: white !important;
}
`