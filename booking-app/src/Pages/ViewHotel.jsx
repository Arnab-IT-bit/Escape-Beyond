import { Box, Container, Grid, styled } from "@mui/material";
import HotelGallery from "../Components/hotel/HotelGallery";
import HotelInfo from "../Components/hotel/HotelInfo";
import ContactSection from "../Components/hotel/ContactSection";
import ReviewForm from "../Components/hotel/ReviewForm";
import ReviewSection from "../Components/hotel/ReviewSection";
import BookingCard from "../Components/hotel/BookingCard";
import { ContainerWrapper } from "../Common/ContainerWrapper";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getHotelById } from "../apis/apis";
import Header from "../Components/Header/Header";
import HotelMap from "../Components/HotelMap.jsx/HotelMap";


const ViewHotel = () => {
  const {id} = useParams()
  const [selectedHotel, setSelectedHotel] = useState(null)
  const fetch_hotel_by_id = async () => {
    try {
      const res = await getHotelById(id);
      setSelectedHotel(res.data.hotel)

    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {fetch_hotel_by_id()},[id])
  return (
    
    <HotelBookingWrapper>
      <HeaderWrapper>
                <ContainerWrapper>
                    <Header/>
                </ContainerWrapper>
    </HeaderWrapper>
      <ContainerWrapper>
        <Container maxWidth="xl" sx={{ py: 4  }}>
            <HotelGallery hotel={selectedHotel}/>
             <HotelInfroWrapper>
              <HotelInfo hotel= {selectedHotel}/>
              
             </HotelInfroWrapper>
      <Grid container spacing={4}>
        {/* Left Side */}
        <Grid size={{ xs: 12, sm: 6, md:7 }} >
          
         
          <ContactSection/>
          <ReviewSection hotel={selectedHotel}/>
          
        </Grid>

        {/* Right Side */}
        <Grid size={{ xs: 12, sm: 6, md:5 }}>
          <BookingCard hotel={selectedHotel}/>
          <HotelMap hotel={selectedHotel}/>
        </Grid>
      </Grid>
    </Container>
    </ContainerWrapper>
    </HotelBookingWrapper>
  );
};

export default ViewHotel;
const HotelBookingWrapper = styled(Box)`
  
`
const HeaderWrapper = styled(Box)`
    background-color: #79d9ff;;
`
const HotelInfroWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
`