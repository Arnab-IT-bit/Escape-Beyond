import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  styled,
} from "@mui/material";
import { useState } from "react";
import ComformationDialog from "./ComformationDialog";

const BookingCard = ({hotel}) => {
    const [bookingData, setBookingData] = useState({
        checkIn : "",
        checkOut : "",
        guests : 1
    })
    const handleChange = (e) => {
        setBookingData(
            (prev) => ({
                ...prev,
                [e.target.name] : e.target.value
            })
        )
    }
    const nights = bookingData.checkIn && bookingData.checkOut ? Math.ceil(
       ( new Date(bookingData.checkOut) - new Date(bookingData.checkIn) )/(1000*60*60*24)
    ) : 0


    const price_per_night_per_guest = hotel?.newPrice; // price /night/guest
    const totalPrice = (price_per_night_per_guest, nights,guests) => {
        return (price_per_night_per_guest*nights*guests)
    }
    

    // Dialog box
    const [open, setOpen] = useState(false);
    const handleClickOpen = () => {
      setOpen(true)
    }
    const handleClose = () => {
      setOpen(false)
    }


    const handleBooking = () => {
      if (nights <=0) {
        return;
      }
      if(!bookingData.checkIn || !bookingData.checkOut){
        return
      }
      handleClickOpen()
    }
  return (

    <BookingCardWrapper>
        <Box
      sx={{
        p: 3,
        borderRadius: 3,
        boxShadow: 2,
        position: "sticky",
        top: 100,
      }}
    >
      <h2 className="title" >
        Book Your Stay
      </h2>

      <StyledTextField
  fullWidth
  type="date"
  variant="outlined"
  margin="normal"
  name="checkIn"
  value={bookingData.checkIn}
  onChange={handleChange}
/>


      <StyledTextField
  fullWidth
  type="date"
  variant="outlined"
  margin="normal"
  name="checkOut"
  value={bookingData.checkOut}
  onChange={handleChange}
/>

      <TextField
        select
        fullWidth
        label="Guests"
        margin="normal"
        name="guests"
        value={bookingData.guests}
        onChange={handleChange}
      >
        <MenuItem value={1}>1 Guest</MenuItem>
        <MenuItem value={2}>2 Guests</MenuItem>
        <MenuItem value={3}>3 Guests</MenuItem>
        <MenuItem value={4}>4 Guests</MenuItem>
      </TextField>

      <Box className="price-details">
  <Box className="price-row">
    <span className="label">Price per guest</span>
    <span className="value">
      ₹{price_per_night_per_guest}
    </span>
  </Box>

  <Box className="price-row">
    <span className="label">Nights</span>
    <span className="value">
      {nights}
    </span>
  </Box>

  <Box className="price-row">
    <span className="label">Guests</span>
    <span className="value">
      {bookingData.guests}
    </span>
  </Box>

  <Box className="price-row">
    <span className="label">Taxes & Fees</span>
    <span className="value">
      18%
    </span>
  </Box>

  <Box className="total-row">
    <span className="total-label">Total</span>
    <span className="total-value">
      ₹{
        totalPrice(
          price_per_night_per_guest,
          nights,
          bookingData.guests,
        )
      }
    </span>
  </Box>
</Box>

      <Button
        fullWidth
        variant="contained"
        size="large"
        sx={{ mt: 3 }}
        onClick={handleBooking}
      >
        Proceed To Payment
      </Button>
    </Box>
    <ComformationDialog hotel = {hotel}open={open} handleClose={handleClose} bookingData={bookingData} nights={nights} totalAmount={totalPrice(
    price_per_night_per_guest,
    nights,
    bookingData.guests,
  )} pricePerNight={price_per_night_per_guest}/>
    </BookingCardWrapper>
  );
};

export default BookingCard;
const BookingCardWrapper = styled(Box)`
    .title{
    font-size: 30px;
    font-weight: 700;
    font-family: "Cormorant Garamond", serif;
  }
  .price-details {
  margin-top: 24px;
  padding: 18px;
  border: 1px solid #e8edf5;
  border-radius: 12px;
  background: #fafbfd;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.price-row:last-child {
  margin-bottom: 0;
}

.label {
  color: #6b7280;
  font-size: 0.95rem;
}

.value {
  font-weight: 600;
  color: #1f2937;
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed #d1d5db;
}

.total-label {
  font-size: 1.1rem;
  font-weight: 700;
  color: #111827;
}

.total-value {
  font-size: 1.4rem;
  font-weight: 700;
  color: #1976d2;
}
`
const StyledTextField  = styled(TextField)`
    
     .MuiOutlinedInput-root {
    cursor: pointer;
  }

  .MuiOutlinedInput-input {
    cursor: pointer;
  }

  input[type="date"] {
    cursor: pointer;
  }

  input[type="date"]::-webkit-calendar-picker-indicator {
    cursor: pointer;
  }
  
`
