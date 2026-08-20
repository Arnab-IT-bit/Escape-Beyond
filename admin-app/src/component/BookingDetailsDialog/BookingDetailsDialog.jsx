import Divider from "@mui/material/Divider";
import Chip from "@mui/material/Chip";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    Typography,
    Box,
    Button
} from "@mui/material";

import styled from "@emotion/styled";

export default function BookingDetailsDialog({

    open,
    onClose,
    booking

}){

    if(!booking) return null;

    return(

        <StyledDialog
            open={open}
            onClose={onClose}
        >

            <StyledTitle>

                Booking Details

            </StyledTitle>

            <ContentWrapper>

                <HotelImage
                    src={`http://localhost:5000${booking.hotel.images[0]}`}
                    alt={booking.hotel.name}
                />

                <Section>
                

                    <BookingIdWrapper>
                        <IdWrapper>Booking ID</IdWrapper>

                        <ID>
                            {booking._id}
                        </ID>
                    </BookingIdWrapper>

                

                    <SectionTitle>

                        Guest Information

                    </SectionTitle>

                    <Row>

                        <Label>Name</Label>

                        <Value>

                            {booking.user.userName}

                        </Value>

                    </Row>

                    <Row>

                        <Label>Email</Label>

                        <Value>

                            {booking.user.email}

                        </Value>

                    </Row>

                </Section>

                <Divider/>

                <Section>

                    <SectionTitle>

                        Hotel Information

                    </SectionTitle>

                    <Row>

                        <Label>Hotel</Label>

                        <Value>

                            {booking.hotel.name}

                        </Value>

                    </Row>

                    <Row>

                        <Label>Location</Label>

                        <Value>

                            {booking.hotel.location.address}

                        </Value>

                    </Row>

                </Section>

                <Divider/>

                <Section>

                    <SectionTitle>

                        Booking Information

                    </SectionTitle>

                    <Row>

                        <Label>Check In</Label>

                        <Value>

                            {new Date(
                                booking.checkIn
                            ).toLocaleDateString()}

                        </Value>

                    </Row>

                    <Row>

                        <Label>Check Out</Label>

                        <Value>

                            {new Date(
                                booking.checkOut
                            ).toLocaleDateString()}

                        </Value>

                    </Row>

                    <Row>

                        <Label>Guests</Label>

                        <Value>

                            {booking.guests}

                        </Value>

                    </Row>

                    <Row>

                        <Label>Total Price</Label>

                        <Value>

                            ₹{booking.totalPrice}

                        </Value>

                    </Row>

                </Section>

                <Divider/>

                <Section>

                    <SectionTitle>

                        Status

                    </SectionTitle>

                    <Row>

                        <Label>Booking</Label>

                        <Chip
                            label={booking.bookingStatus}
                            color="success"
                        />

                    </Row>

                    <Row>

                        <Label>Payment</Label>

                        <Chip
                            label={booking.paymentStatus}
                            color="primary"
                        />

                    </Row>

                </Section>

                <CloseButton
                    variant="contained"
                    onClick={onClose}
                >

                    Close

                </CloseButton>

            </ContentWrapper>

        </StyledDialog>

    )

}
export const StyledDialog = styled(Dialog)`
    .MuiPaper-root{
        width:850px;
        max-width:95%;
        border-radius:20px;
        overflow:hidden;
    }
`;

export const StyledTitle = styled(DialogTitle)`
    font-family:"Cormorant Garamond",serif;
    font-size:34px;
    font-weight:700;
    color:#14213d;
    border-bottom:1px solid #ececec;
`;

export const ContentWrapper = styled(DialogContent)`
    padding:30px;
`;

export const Section = styled(Box)`
    margin-bottom:28px;
`;

export const SectionTitle = styled(Typography)`
    font-family:"Cormorant Garamond",serif;
    font-size:24px;
    font-weight:700;
    color:#14213d;
    margin-bottom:15px;
`;

export const Row = styled(Box)`
    display:flex;
    justify-content:space-between;
    margin-bottom:10px;
`;

export const Label = styled(Typography)`
    font-family:"Kumbh Sans",sans-serif;
    font-weight: 400;
    font-size: 14px;
    color:#555;

`;

export const Value = styled(Typography)`
    font-family:"Kumbh Sans",sans-serif;
    font-weight: 400;
    font-size: 14px;
    color:#555;
`;

export const HotelImage = styled("img")`
    width:100%;
    height:220px;
    object-fit:cover;
    border-radius:15px;
    margin-bottom:20px;
`;

export const CloseButton = styled(Button)`
    font-family:"Kumbh Sans",sans-serif;
    text-transform:none;
    margin-top:15px;
`;
const IdWrapper = styled(Box)`
    font-family:"Cormorant Garamond",serif;
    font-size:24px;
    font-weight:700;
    color:#14213d;
    
`
const BookingIdWrapper = styled(Box)`
    display:flex;
    justify-content:space-between;
    
    margin-bottom:10px;
    
`
const ID = styled(Box)`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 8px 18px;

    background: #fff8db;
    border: 1px solid #facc15;

    color: #92400e;

    border-radius: 10px;

    font-family: "Kumbh Sans", sans-serif;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.8px;

    box-shadow: 0 2px 8px rgba(250, 204, 21, 0.18);
`