import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  styled,
} from "@mui/material";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import { createOrder, verifyPayment } from "../../apis/apis";
import { useNavigate } from "react-router-dom";
import { handleDownloadInvoice } from "../../Common/invoive";


export default function ConfirmationDialog({
  hotel,
  open,
  handleClose,
  bookingData,
  nights,
  totalAmount,
  pricePerNight,
}) {

  const navigate = useNavigate();
  const handlePayment = async () => {
    try {
      const response = await createOrder(hotel._id,bookingData.checkIn,bookingData.checkOut,bookingData.guests);
      const order = response.order;
      const user = JSON.parse(localStorage.getItem("user"));
      console.log(process.env.REACT_APP_RAZORPAY_KEY_ID);

      const options = {
         key: process.env.REACT_APP_RAZORPAY_KEY_ID,

            amount: order.amount,
            currency: order.currency,
            name: "StayNest",
            description: "Hotel Booking",
            order_id: order.id,
            handler: async function (response) {
              try {
                const verifyResponse = await verifyPayment({
                   razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,

                  hotelId: hotel._id,
                  checkIn: bookingData.checkIn,
                  checkOut: bookingData.checkOut,
                  guests: bookingData.guests,
                })
                  await handleDownloadInvoice(verifyResponse.booking._id , false, true);
                // close the dialog
                handleClose();
                navigate("/my-bookings");
              } catch (error) {
                console.log(error)
              }
            },

            prefill: {
                name: user?.userName,
                email: user?.email,
            },
            theme: {
                color: "#1976d2",
            },
      }
      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.log(error)
    }
  }
  return (
  
      <StyledDialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          className: "dialog-paper",
        }}
      >
        <DialogTitle>
          <Box className="header">
            <CheckCircleRoundedIcon className="success-icon" />

            <Typography className="title">
              Booking Confirmation
            </Typography>

            <Typography className="subtitle">
              Please review your booking details before payment
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent>
          <Box className="details">

            <Box className="detail-card">
              <CalendarMonthRoundedIcon className="icon" />

              <Box>
                <Typography className="label">
                  Check In
                </Typography>

                <Typography className="value">
                  {bookingData.checkIn}
                </Typography>
              </Box>
            </Box>

            <Box className="detail-card">
              <CalendarMonthRoundedIcon className="icon" />

              <Box>
                <Typography className="label">
                  Check Out
                </Typography>

                <Typography className="value">
                  {bookingData.checkOut}
                </Typography>
              </Box>
            </Box>

            <Box className="detail-card">
              <GroupsRoundedIcon className="icon" />

              <Box>
                <Typography className="label">
                  Guests
                </Typography>

                <Typography className="value">
                  {bookingData.guests} Guests
                </Typography>
              </Box>
            </Box>

            <Box className="detail-card">
              <HotelRoundedIcon className="icon" />

              <Box>
                <Typography className="label">
                  Nights
                </Typography>

                <Typography className="value">
                  {nights} Nights
                </Typography>
              </Box>
            </Box>

            <Box className="detail-card">
              <CurrencyRupeeRoundedIcon className="icon" />

              <Box>
                <Typography className="label">
                  Price Per Night
                </Typography>

                <Typography className="value">
                  ₹{pricePerNight}
                </Typography>
              </Box>
            </Box>

            <Box className="total-box">
              <Typography className="total-text">
                Total Amount
              </Typography>

              <Typography className="total-price">
                ₹{totalAmount}
              </Typography>
            </Box>

          </Box>
        </DialogContent>

        <DialogActions className="actions">
          <Button
            className="cancel-btn"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            className="payment-btn"
            onClick={handlePayment}
          >
            Proceed to Payment
          </Button>
        </DialogActions>
      </StyledDialog>
    
  );
}
const StyledDialog = styled(Dialog)`
  .dialog-paper {
    border-radius: 24px;
    padding: 10px;
  }

  .header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .success-icon {
    font-size: 70px;
    color: #22c55e;
    margin-bottom: 10px;
  }

  .title {
    font-size: 38px;
    font-weight: 700;
    font-family: "Cormorant Garamond", serif;
    color: #111827;
  }

  .subtitle {
    color: #6b7280;
    margin-top: 10px;
    font-size: 15px;
  }

  .details {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-top: 15px;
  }

  .detail-card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 18px;
    border-radius: 16px;
    border: 1px solid #edf2f7;
    background: #fafafa;
    transition: 0.3s;
  }

  .detail-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  }

  .icon {
    color: #1976d2;
    font-size: 30px;
  }

  .label {
    color: #6b7280;
    font-size: 14px;
  }

  .value {
    font-size: 18px;
    font-weight: 600;
    color: #111827;
  }

  .total-box {
    margin-top: 10px;
    padding: 22px;
    border-radius: 18px;
    background: linear-gradient(135deg, #1976d2, #42a5f5);

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .total-text {
    color: white;
    font-size: 18px;
    font-weight: 600;
  }

  .total-price {
    color: white;
    font-size: 34px;
    font-weight: 700;
  }

  .actions {
    padding: 20px;
    gap: 15px;
  }

  .cancel-btn,
  .payment-btn {
    flex: 1;
    height: 50px;
    border-radius: 12px;
    text-transform: none;
    font-size: 16px;
    font-weight: 600;
  }
`;