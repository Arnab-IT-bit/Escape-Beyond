import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { cancellBooking, getBookingById, getInvoice } from '../apis/apis';
import { Box, Button, Card, Chip, Typography, styled } from "@mui/material";
import Header from '../Components/Header/Header';
import { ContainerWrapper } from '../Common/ContainerWrapper';
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import GroupsIcon from "@mui/icons-material/Groups";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CheckIcon from "@mui/icons-material/Check";
import StarIcon from "@mui/icons-material/Star";
import { Divider } from "@mui/material";
import CancelBookingDialog from '../Components/Booking/CancelBookingDialog';
import jsPDF from 'jspdf';
import autoTable from "jspdf-autotable";
import { handleDownloadInvoice } from '../Common/invoive';
import ReviewForm from '../Components/hotel/ReviewForm';
import { useSnackbar } from '../Components/Alerts/SnackbarContext';

const API_URL = process.env.REACT_APP_API_URL;
export default function BookingDetails() {
    const {showSnackbar} = useSnackbar()
    const navigate = useNavigate()
    const {id} = useParams();
    const [booking, setBooking] = useState(null)
    const [openDialog, setOpenDialog] = useState(false); /* for booking cancelation */
    const fetchBooking = async () => {
        try {
            const response = await getBookingById(id);
            setBooking(response.booking)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        fetchBooking()
    }, [])
    console.log(booking)
    if(!booking){
        return <p>Loading!!!</p>
    }
       
    const nights = Math.ceil((new Date(booking?.checkOut) - new Date(booking?.checkIn))/ (1000 * 60 * 60 * 24))
    const totalPrice = (roomPrice, guests, nights) => {
        return (roomPrice * guests * nights)
    }

    // cancel booking 
    
    const handleOpenDialog = () => {
        setOpenDialog(true);
    }
    const handleCloseDialog = () => {
        setOpenDialog(false);
    }
    const handleCancelBooking = async () => {
        try {
            const res = await cancellBooking(id);
            fetchBooking();
            setOpenDialog(false)
            showSnackbar("Booking cancelled", "error")
        } catch (error) {
            console.log(error)
        }
    }

    // invoice download

    

  return (
    <BookingDetailsWrapper>
        <HeaderWrapper>
            <ContainerWrapper>
                <Header/>
            </ContainerWrapper>
        </HeaderWrapper>
        <ContainerWrapper>
        {/* Hotel Image */}
        <HotelImage
            src={`${API_URL}${booking.hotel.images[0]}`}
            alt={booking.hotel.name}
        />

        <Content>

            {/* Hotel Header */}
            <HotelName>
                {booking.hotel?.name}
            </HotelName>

            <Location>
                📍 {booking.hotel.location.address} {", "} {booking.hotel.location.city}
            </Location>

            {/* Booking Information */}
            <Section>

                <SectionTitle>
                    Booking Information
                </SectionTitle>

                <InfoGrid>
                    <InfoCard>
                        <Label>
                            <CalendarMonthIcon fontSize="small" />
                            Check In
                        </Label>

                        <Value>
                            {new Date(booking?.checkIn).toLocaleDateString()}
                        </Value>

                     </InfoCard>

                    <InfoCard>

                        <Label>
                            <CalendarMonthIcon fontSize="small" />
                            Check Out
                        </Label>

                        <Value>
                            {new Date(booking?.checkOut).toLocaleDateString()}
                        </Value>

                    </InfoCard>

                    <InfoCard>

                        <Label>
                            <GroupsIcon fontSize="small" />
                            Guests
                        </Label>

                        <Value>
                            {booking.guests}
                        </Value>

                    </InfoCard>

                    <InfoCard>

                        <Label>
                            <CheckCircleIcon fontSize="small" color="success" />
                            Booking Status
                        </Label>

                        <Value>
                            {booking.bookingStatus}
                        </Value>

                    </InfoCard>

                    <InfoCard>

                        <Label>
                            <CreditCardIcon fontSize="small" />
                            Payment Status
                        </Label>
                        <Chip 
                        sx={{marginTop: "10px"}}
                            label={booking.paymentStatus}
                            color={
                                booking.paymentStatus === "Paid"
                                    ? "success"
                                    : "warning"
                            }
                            variant="filled"
                        />

                    </InfoCard>

                    <InfoCard>

                        <Label>
                            <ConfirmationNumberIcon fontSize="small" />
                            Booking ID
                        </Label>

                        <Value>
                            {booking._id}
                        </Value>
                    </InfoCard>    

                </InfoGrid>

            </Section>

            {/* Price Summary */}
            <Section>

                <SectionTitle>
                    Price Summary
                </SectionTitle>

                <InfoCard>

                    <PriceRow>
                        <span>Room Price</span>
                        <span>₹ {booking.hotel.newPrice}</span>
                    </PriceRow>

                    <PriceRow>
                        <span>Total Guests</span>
                        <span>{booking.guests}</span>
                    </PriceRow>

                    <PriceRow>
                        <span>Total Nights</span>
                        <span>
                            {nights}
                        </span>
                    </PriceRow>

                    <Divider sx={{ my: 2 }} />

                    <TotalPriceRow>
                        <span>Total Amount</span>
                        <span>₹ {totalPrice(booking.hotel.newPrice, booking.guests, nights)}</span>
                    </TotalPriceRow>

                </InfoCard>

            </Section>
            <Section>
                <ReviewForm bookingId={id}/>
            </Section>

            {/* Buttons */}
            <ButtonWrapper>

                <BackButton onClick={() => navigate("/my-bookings")}>
                    Back
                </BackButton>

                <CancelButton
                    disabled={booking.bookingStatus === "Cancelled"}
                    onClick={handleOpenDialog}
                >
                    {booking.bookingStatus === "Cancelled"
                        ? "Booking Cancelled"
                        : "Cancel Booking"}
                </CancelButton>

                <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleDownloadInvoice(id)}
                >
                    Download Invoice
                </Button>

            </ButtonWrapper>
            <CancelBookingDialog open={openDialog} close={handleCloseDialog} handleCancelBooking={handleCancelBooking}/>

        </Content>
        </ContainerWrapper>
    </BookingDetailsWrapper>
  )
}
const BookingDetailsWrapper = styled(Box)`
    
`
const HeaderWrapper = styled(Box)`
     background-color: #79d9ff;
`





export const HotelImage = styled("img")`
    width:100%;
    height:420px;
    object-fit:cover;
    margin-top: 60px;
`;
export const Content = styled(Box)`
    
`;
export const HotelName = styled(Typography)`
    font-size:40px;
    font-weight:600;
    color:#1d3557;
    font-family: "Cormorant Garamond", serif;
`;
export const Location = styled(Typography)`
    color:#777;
    margin-top:10px;
    display:flex;
    align-items:center;
    gap:8px;
`;
export const Section = styled(Box)`
    margin-top:35px;
    
`;
export const SectionTitle = styled(Typography)`
    font-size:30px;
    font-weight:700;
    margin-bottom:20px;
    font-family: "Cormorant Garamond", serif;
    border-bottom: 1px dashed grey;
    padding-bottom: 10px;
`;
export const InfoGrid = styled(Box)`
    display:grid;
    grid-template-columns:repeat(2,1fr);
    gap:20px;
`;
export const InfoCard = styled(Card)`
    padding: 20px;
    border-radius: 16px;
    border: 1px solid #E5E7EB;
    box-shadow: none;
    transition: all 0.3s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    }
`;
export const ButtonWrapper = styled(Box)`
    margin-top: 40px;
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    margin-bottom: 70px;
`;
export const BackButton = styled(Button)`
    &&{
        padding: 10px 28px;
        border-radius: 10px;
        border: 2px solid #1976d2;
        color: #1976d2;
        font-weight: 600;
        text-transform: none;
        transition: all .3s;

        &:hover{
            background: #1976d2;
            color: white;
        }
    }
`;
export const CancelButton = styled(Button)`
    &&{
        padding: 10px 28px;
        border-radius: 10px;
        background: #dc2626;
        color: white;
        font-weight: 600;
        text-transform: none;
        transition: all .3s;

        &:hover{
            background: #b91c1c;
        }
    }
`;
export const Label = styled(Typography)`
    display: flex;
    align-items: center;
    gap: 8px;
    color: #0b0b0c;
    font-size: 20px;
    font-weight: 700;
    font-family: "Cormorant Garamond", serif;
`;
export const Value = styled(Typography)`
    margin-top: 10px;
    font-size: 18px;
    font-weight: 600;
    /* color: #111827; */
    letter-spacing: 0.3px;
    line-height: 1.6;
    word-break: break-word;
    font-family: "Kumbh Sans", sans-serif;
        color: #565555;
`;

/* price section */
export const PriceRow = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;

    span:first-of-type{
        color: #6B7280;
        font-size: 16px;
    }

    span:last-of-type{
        color: #111827;
        font-weight: 600;
        font-size: 16px;
    }
`;
export const TotalPriceRow = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;

    span:first-of-type{
        font-size: 20px;
        font-weight: 700;
        color: #111827;
        font-family: "Cormorant Garamond", serif;
    }

    span:last-of-type{
        font-size: 26px;
        font-weight: 700;
        color: #0F766E;
    }
`;