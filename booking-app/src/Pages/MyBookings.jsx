import { useEffect, useState } from "react"
import { cancellBooking, getMyBookings } from "../apis/apis";
import { Box, Button, Card, Chip, Typography, styled } from "@mui/material";
import { ContainerWrapper } from "../Common/ContainerWrapper";
import Header from "../Components/Header/Header";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import BookingAnimation from "../Components/Booking/BookingAnimation";
import EmptyBooking from "../Components/Booking/EmptyBooking";
import { useNavigate } from "react-router-dom";
import CancelBookingDialog from "../Components/Booking/CancelBookingDialog";
import { useSnackbar } from "../Components/Alerts/SnackbarContext";


const API_URL = process.env.REACT_APP_API_URL;
const MyBookings = () => {
    const {showSnackbar} = useSnackbar()
    const [bookings, setBookings] = useState([]);

    
    const navigate = useNavigate()
    const fetchBooking = async () => {
        try {

            const response = await getMyBookings();
            console.log("Response:", response);
            setBookings(response?.bookings)
            
        } catch (error) {
             console.log("Error:", error.response?.data);
        }
    }
    useEffect(() => {
        fetchBooking()
    },[]);
    console.log(bookings);
    const nights = (checkIn, checkOut) =>{
        return Math.ceil((new Date(checkOut) - new Date(checkIn))/ (1000 * 60 * 60 * 24))
    }
    const totalPrice = (roomPrice, guests, nights) => {
        return (roomPrice * guests * nights)
    }

    // for dialog section
    const [openDialog, setOpenDialog] = useState(false);
    const handleOpen = () => {
        setOpenDialog(true)
    }
    const handleClose = () => {
        setOpenDialog(false)
    }
    const handleCancelBooking = async (id) => {
        try {

            const res = await cancellBooking(id)
            showSnackbar(res.message)
            fetchBooking()
            setOpenDialog(false)
            
            
        } catch (error) {
            console.log(error)
        }
    }

    
    return (
        <MyBookingWrapper>
            
                <HeaderWrapper>
                    <ContainerWrapper><Header/></ContainerWrapper>
                </HeaderWrapper>
            
            <ContainerWrapper>
                <PageWrapper>
                
                
                    <PageTitle>
                    My Bookings
                    
                </PageTitle>
                
                

                {
    bookings.length > 0 ? (
        <BookingWrapper>
            {bookings.map((booking) => (
                
                <BookingCard key={booking._id}>

                <HotelImage
                    src={`${API_URL}${booking.hotel.images[0]}`}
                    alt={booking.hotel.name}
                />

                <InfoWrapper>

                    <TopSection>

                        <div>

                            <HotelName>
                                {booking.hotel.name}
                            </HotelName>

                            <HotelLocation>
                                <LocationOnOutlinedIcon fontSize="small" />
                                {booking.hotel.location.address},{" "}
                                {booking.hotel.location?.city}
                            </HotelLocation>

                        </div>

                    </TopSection>

                    <Price>
                        ₹ {totalPrice(booking?.hotel?.newPrice, booking.guests, nights(booking.checkIn, booking.checkOut))}
                    </Price>

                    <DetailsWrapper>

                        <DetailItem>
                            <span style={{ display: "flex", alignItems: "center" }}>
                                <CalendarMonthOutlinedIcon
                                    fontSize="small"
                                    sx={{ mr: 0.5 }}
                                />
                                Check In
                            </span>

                            <p>
                                {new Date(booking.checkIn).toLocaleDateString()}
                            </p>
                        </DetailItem>

                        <DetailItem>
                            <span style={{ display: "flex", alignItems: "center" }}>
                                <CalendarMonthOutlinedIcon
                                    fontSize="small"
                                    sx={{ mr: 0.5 }}
                                />
                                Check Out
                            </span>

                            <p>
                                {new Date(booking.checkOut).toLocaleDateString()}
                            </p>
                        </DetailItem>

                        <DetailItem>
                            <span style={{ display: "flex", alignItems: "center" }}>
                                <GroupOutlinedIcon
                                    fontSize="small"
                                    sx={{ mr: 0.5 }}
                                />
                                Guests
                            </span>

                            <p>{booking.guests}</p>
                        </DetailItem>

                    </DetailsWrapper>

                </InfoWrapper>

                <ActionWrapper>

                    {
                        booking.bookingStatus === "Confirmed" ? (
                            <Chip
                                label="Confirmed"
                                color="success"
                                variant="filled"
                            />
                        ) : (
                            <Chip
                                label="Cancelled"
                                color="error"
                                variant="filled"
                            />
                        )
                    }

                    <ButtonWrapper>

                        <ViewButton onClick={() => navigate(`/booking/${booking._id}`)}>
                            View Details
                        </ViewButton>

                        {/* <CancelButton
                            disabled={booking.bookingStatus === "Cancelled"}
                            onClick={handleOpen}
                        >
                            {booking.bookingStatus === "Cancelled"
                                ? "Booking Cancelled"
                                : "Cancel Booking"}
                        </CancelButton> */}

                    </ButtonWrapper>

                </ActionWrapper>
                
                </BookingCard>
                
            
            
            
            ))}
            
            <BookingAnimation/>
            <CancelBookingDialog open={openDialog} close={handleClose} handleCancelBooking={()=>{handleCancelBooking()}}/>
        </BookingWrapper>
    ) : (
        <EmptyBookingWrapper>

            <EmptyBoard>
                <EmptyTitle>
                    No Booking yet
                </EmptyTitle>
                <EmptyBooking/>
                <Button variant="contained" onClick={() => navigate("/hotel-list")} >
                    Explore Now
                </Button>

            </EmptyBoard>

        </EmptyBookingWrapper>
    )
}

                </PageWrapper>
                
            </ContainerWrapper>
            
        </MyBookingWrapper>
    )
}

export default MyBookings;

const BookingWrapper = styled(Box)``

const HeaderWrapper = styled(Box)`
    background-color: #79d9ff;
`
const HeaderSectionWrapper = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: space-between;
`

export const PageWrapper = styled(Box)`
    min-height: 100vh;
    padding: 50px 0;
     
`;

export const PageTitle = styled(Typography)`
    text-align: center;
    font-size: 40px;
    font-weight: 700;
    color: #1d3557;
    margin-bottom: 45px;
      font-family: "Cormorant Garamond", serif;
`;

export const BookingCard = styled(Box)`
    
    margin: 0 auto 28px auto;
    padding: 18px 22px;
    display: flex;
    align-items: center;
    gap: 22px;

    border-radius: 22px;
  

    

    transition: all .35s ease;

    &:hover{
        transform: translateY(-6px);
        box-shadow: 0 18px 45px rgba(56, 73, 84, 0.14);
    }
`;

export const HotelImage = styled("img")`
    width: 170px;
    height: 150px;
    border-radius: 18px;
    object-fit: cover;
`;

export const InfoWrapper = styled(Box)`
    flex: 1;
    display: flex;
    flex-direction: column;
    margin-left: 25px;
`;

export const TopSection = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
`;

export const HotelName = styled(Typography)`
    font-size: 26px;
    font-weight: 700;
    font-family: "Cormorant Garamond", serif;
    color: #1f2937;
`;

export const HotelLocation = styled(Typography)`
    margin-top: 8px;
    color: #6b7280;
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 6px;    
font-family: "Kumbh Sans", sans-serif;

`;

export const Price = styled(Typography)`
    margin-top: 18px;
    font-size: 28px;
    font-weight: bold;
    color: #1565c0;
`;

export const DetailsWrapper = styled(Box)`
    display: flex;
    gap: 35px;
    margin-top: 20px;
`;

export const DetailItem = styled(Box)`
    display: flex;
    flex-direction: column;

    span{
        color:#9ca3af;
        font-size:13px;
        margin-bottom:5px;
    }

    p{
        color:#3b4f6b;
        font-size:16px;
        font-weight:600;
        font-family: "Kumbh Sans", sans-serif;
    }
`;

export const StatusChip = styled(Chip)`
    font-weight: 700;
    border-radius: 25px;
`;

export const ActionWrapper = styled(Box)`
    display:flex;
    flex-direction:column;
    justify-content:space-between;
    align-items:flex-end;
    height:150px;
`;

export const ViewButton = styled(Button)`
    background:#1565c0;
    color:white;
    padding:8px 20px;
    border-radius:12px;
    text-transform:none;
    font-weight:600;

    &:hover{
        background:#0d47a1;
    }
`;

export const CancelButton = styled(Button)`
    
    color:#dc2626;
    border:1px solid #dc2626;
    border-radius:12px;
    text-transform:none;
    font-weight:600;
    padding:8px 20px;

    &:hover{
        background:#fee2e2;
        border-color:#b91c1c;
    }
`;
const MyBookingWrapper = styled(Box)``
export const ButtonWrapper = styled(Box)`
    display: flex;
    gap: 12px;
`;
export const EmptyBookingWrapper = styled(Box)({
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "70px",
});

export const EmptyBoard = styled(Box)({
    width: "520px",
    minHeight: "260px",
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,.15)",
    padding: "40px",
    textAlign: "center",
    position: "relative",
    animation: "swing 4s ease-in-out infinite",
    transformOrigin: "top center",

    "&::before": {
        content: '""',
        position: "absolute",
        width: "4px",
        height: "80px",
        background: "#795548",
        top: "-80px",
        left: "90px",
    },

    "&::after": {
        content: '""',
        position: "absolute",
        width: "4px",
        height: "80px",
        background: "#795548",
        top: "-80px",
        right: "90px",
    },

    "@keyframes swing": {
        "0%": {
            transform: "rotate(-2deg)",
        },
        "50%": {
            transform: "rotate(2deg)",
        },
        "100%": {
            transform: "rotate(-2deg)",
        },
    },
});

export const EmptyTitle = styled(Typography)({
    fontSize: "32px",
    fontWeight: 700,
    fontFamily: "'Cormorant Garamond', serif",
    color: "#666",

});



export const ExploreButton = styled(Button)({
    marginTop: "30px",
    padding: "12px 30px",
    borderRadius: "12px",
    textTransform: "none",
});