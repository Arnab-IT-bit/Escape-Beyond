import React, { useEffect, useState } from 'react'
import Banner from '../Components/Banner/Banner'
import bannerImg1 from '../assets/bannerImg1.png'
import Form from '../Components/Form/Form'
import { Box, Grid, styled, Dialog, DialogContent, IconButton, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import DestCard1 from '../assets/DestCard1.png'
import DestCard2 from '../assets/DestCard2.png'
import DestCard3 from '../assets/DestCard3.png'
import DestCard4 from '../assets/DestCard4.png'
import { ContainerWrapper } from '../Common/ContainerWrapper'
import CardDest from '../Components/CardDest/CardDest'
import Slider from '../Components/Slider/Slider'
import HeadingWrapper from '../Common/HeadingWrapper'
import partCard1 from '../assets/resortCard1.png'
import partCard2 from '../assets/resortCard2.png'
import partCard3 from '../assets/resortCard3.png'
import partCard4 from '../assets/resortCard4.png'
import partCard5 from '../assets/resortCard5.png'
import ResortCard from '../Components/ResortCard/ResortCard'
import BlueButton from '../Components/BlueButton/BlueButton'
import lady from '../assets/lady.png'
import { getCards } from '../apis/apis'
import { useQuery } from "@tanstack/react-query";

const API_URL = process.env.REACT_APP_API_URL;
function DestinationListing() {

  const [open, setOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  const handleOpen = (destination) => {
    setSelectedDestination(destination)
    setOpen(true)
  }
  const handleClose = () => {
    setOpen(false)
    setSelectedDestination(null)
  }


  // const destinations = [
  //     {
  //       image : DestCard1,
  //       heading : "Bali, Indonesia",
  //       desc : "Experience the serenity of Ubud's lush landscapes, indulge in luxurious spa treatments, and immerse yourself in Balinese culture through traditional ceremonies and yoga retreats."
  //     },
  //     {
  //       image : DestCard2,
  //       heading : "Amalfi Coast, Italy",
  //       desc : "Discover the beauty of the Mediterranean coastline while indulging in exquisite Italian cuisine, exploring charming coastal villages, and rejuvenating with scenic hikes and rejuvenating spa treatments"
  //     },
  //     {
  //       image : DestCard3,
  //       heading : "Costa Rica",
  //       desc : "Immerse yourself in the tropical paradise of Costa Rica, where wellness retreats offer yoga, meditation, and eco-friendly adventures amidst stunning rainforests and pristine beaches."
  //     },
  //     {
  //       image : DestCard4,
  //       heading : "Kyoto, Japan",
  //       desc : "Delve into the tranquility of Kyoto's ancient temples and gardens, experience traditional tea ceremonies, and enjoy the art of Japanese cuisine as you explore the city's rich cultural heritage."
  //     },
  //     {
  //       image : DestCard1,
  //       heading : "Bali, Indonesia",
  //       desc : "Experience the serenity of Ubud's lush landscapes, indulge in luxurious spa treatments, and immerse yourself in Balinese culture through traditional ceremonies and yoga retreats."
  //     },
  //     {
  //       image : DestCard2,
  //       heading : "Amalfi Coast, Italy",
  //       desc : "Discover the beauty of the Mediterranean coastline while indulging in exquisite Italian cuisine, exploring charming coastal villages, and rejuvenating with scenic hikes and rejuvenating spa treatments"
  //     },
  //     {
  //       image : DestCard3,
  //       heading : "Costa Rica",
  //       desc : "Immerse yourself in the tropical paradise of Costa Rica, where wellness retreats offer yoga, meditation, and eco-friendly adventures amidst stunning rainforests and pristine beaches."
  //     },
  //     {
  //       image : DestCard4,
  //       heading : "Kyoto, Japan",
  //       desc : "Delve into the tranquility of Kyoto's ancient temples and gardens, experience traditional tea ceremonies, and enjoy the art of Japanese cuisine as you explore the city's rich cultural heritage."
  //     },
  //     {
  //       image : DestCard2,
  //       heading : "Amalfi Coast, Italy",
  //       desc : "Discover the beauty of the Mediterranean coastline while indulging in exquisite Italian cuisine, exploring charming coastal villages, and rejuvenating with scenic hikes and rejuvenating spa treatments"
  //     },
  //     {
  //       image : DestCard3,
  //       heading : "Costa Rica",
  //       desc : "Immerse yourself in the tropical paradise of Costa Rica, where wellness retreats offer yoga, meditation, and eco-friendly adventures amidst stunning rainforests and pristine beaches."
  //     },
      
  
  //   ] 
   

const { data : destinations, isLoading, error } = useQuery({
  queryKey: ["destinations"],
  queryFn: async () => {
    const res = await getCards();
    return res.data.dest;
  },
});
  const partner_card = [
    {
      img: partCard1,
      heading:"Four Seasons Hotels and Resorts",
      text:"Offering luxurious accommodations, impeccable service, and breathtaking locations worldwide, Four Seasons is synonymous with excellence and refinement."
    },
    {
      img: partCard2,
      heading:"Belmond",
      text:"Renowned for their iconic train journeys, exquisite hotels, and river cruises, Belmond creates unforgettable experiences that blend luxury, adventure, and cultural immersion."
    },
    {
      img: partCard3,
      heading:"Aman Resorts",
      text:"Setting the standard for luxury hospitality, Aman Resorts provides unparalleled tranquility and elegance in their stunning properties across the globe."
    },
    {
      img: partCard4,
      heading:"Ritz-Carlton",
      text:"With a legacy of sophistication and unparalleled service, Ritz-Carlton properties offer refined luxury and exceptional amenities in some of the world's most sought-after destinations."
    },
    {
      img: partCard5,
      heading:"Rosewood Hotels & Resorts",
      text:"Known for their dedication to creating immersive experiences, Rosewood properties combine luxury with a sense of place, capturing the essence of each unique destination."
    }

  ]  
  return (
    <div>
        <Banner bgImg={bannerImg1} heading="Destination"/>
        <ContainerWrapper>
          <UpperCardWrapper>
            <Grid container spacing={4} justifyContent="center" sx={{ justifyContent: "center" }}  alignItems="stretch" >

              {
                destinations?.map((item, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index} >

                    <CardDest image={`${API_URL}/uploads/destCards/${item.image}`} heading={item.heading} desc={item.desc} onLearnMore={()=>handleOpen(item)}/>

                  </Grid> 
                ))
              }

            </Grid>
          </UpperCardWrapper>

           {/* Dialog */}

            <Dialog
              open = {open}
              onClose={handleClose}
              maxWidth = "md"
              fullWidth
              slotProps={{
    backdrop: {
      sx: {
        backgroundColor: "rgba(0,0,0,0.85)",
      },
    },
  }}
               sx={{
    "& .MuiDialog-paper": {
      overflow: "visible",
      position: "relative",
      borderRadius: 0,
    },
  }}
              
            >
              <IconButton
                
                onClick={handleClose}
                sx = {{
                  position: "absolute",
                  top: -20,
                  right: -20,
                  width: 54,
                  height: 54,
                  bgcolor: "#fff",
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
                  "&:hover": {
                    bgcolor: "#fff",
                  },
                  zIndex: 10,
                }}
                  
                >
                  <CloseIcon sx={{fontSize: 28, color: "#000" }} />
                </IconButton>
              <DialogContent sx={{padding : 0}}>
                

                {
                  selectedDestination && (
                    <>
                      <img src={`${API_URL}/uploads/destCards/${selectedDestination.image}`} alt="" style={{width:"100%", height:"350px",objectFit:"cover"}} />
                      <div style={{padding:"30px"}}>

                        <Typography variant='h4' gutterBottom sx={{
                          fontFamily:'"Cormorant Garamond", serif',
                          fontWeight:'400',
                          color:"#212121"
                        }}> 
                          {selectedDestination.heading}
                        </Typography>
                        <Typography variant='body1'
                          sx={{
                            fontFamily:"Kumbh Sans",
                            fontWeight:"400",
                            color:"#565555",
                            fontSize:"15px",
                            marginBottom:"30px"
                          }}
                        >
                          {selectedDestination.desc}
                        </Typography>

                      </div>
                    </>
                  )
                }

              </DialogContent>
              
            </Dialog>

          <LadyWrapper>
            <Grid container spacing={5} alignItems = "center" >
              <Grid size = {{md:5}} sx={{display:"flex"}}>
                <img src={lady} alt="" /  >
              </Grid>
              <Grid size = {{md:7}}>
                <h2>
                  Discussing partnership and branding
                </h2>
                <p style={{marginBottom: "30px"}}>
                  Escape Beyond Travel takes pride in our strong partnerships that allow us to provide our clients with exceptional and exclusive travel experiences. As an affiliate of the esteemed Gifted Travel Network, we have access to a vast network of resources, industry expertise, and support that enables us to offer unparalleled service and personalized itineraries.
                </p>
                <p style={{marginBottom:"30px"}} >
                  In addition to our affiliation with Gifted Travel Network, we are proud to partner with Virtuoso, a renowned global network of luxury travel advisors and suppliers. This partnership grants us access to a curated collection of the world's finest hotels, resorts, cruise lines, and tour operators. Virtuoso's reputation for excellence and their commitment to delivering extraordinary experiences align perfectly with our own values and mission.
                </p>
                <p>
                  By leveraging our Virtuoso partnership, we are able to design unique and special luxurious itineraries that go beyond the ordinary, ensuring that our clients receive the utmost value for their travel investment. From exclusive amenities and complimentary upgrades to VIP access and personalized services, our Virtuoso partners add an extra layer of luxury and distinction to our clients' travel experiences.
                </p>

              </Grid>
            </Grid>
          </LadyWrapper>

          <LowerCardWrapper>
            <HeadingWrapper heading="Here are just a few of our esteemed Virtuoso partners who consistently exceed expectations and provide exceptional experiences:" color="#565555" />

            <PartnerCardWrapper>
              <Grid container spacing={3.8} justifyContent="center" sx={{ justifyContent: "center" }}  >
                {
                  partner_card.map((item, index) => (
                    <Grid size = {{xs: 12, sm: 6, md: 4}} key={index}>
                      
                      <ResortCard image={item.img} heading={item.heading} text={item.text} />
                    </Grid>

                  ))
                }
              </Grid>
            </PartnerCardWrapper>

            <LowerParaWrapper>
                <p style={{marginBottom:"24px"}} >
                  In addition to our affiliation with Gifted Travel Network, we are proud to partner with Virtuoso, a renowned global network of luxury travel advisors and suppliers. This partnership grants us access to a curated collection of the world's finest hotels, resorts, cruise lines, and tour operators. Virtuoso's reputation for excellence and their commitment to delivering extraordinary experiences align perfectly with our own values and mission.
                </p>
                <p>
                  When you travel with Escape Beyond Travel, you can trust that our network of esteemed partners will go above and beyond to deliver the value and luxury you deserve. Contact us today to embark on a journey of a lifetime, where every moment is crafted with excellence and tailored to your desires.
                </p>
            </LowerParaWrapper>

            <PartnerButtonWrapper>
              <BlueButton text="Book A Consultation" link_to="/bookConsultation" />
            </PartnerButtonWrapper>
            <HotelListWrapper>
                <BlueButton text ="View Our Hotels" link_to="/hotel-list"/>
            </HotelListWrapper>

          </LowerCardWrapper>
          
        </ContainerWrapper>
        <Slider/>
        <Form/>
    </div>
  )
}

export default DestinationListing
const UpperCardWrapper = styled(Box)`
  margin: 70px 0 100px 0;
`
const LowerCardWrapper = styled(Box)`
  
`
const PartnerCardWrapper = styled(Box)`
  margin-top: 50px;
`
const LowerParaWrapper = styled(Box)`
margin: 50px 0 47px 0;
  p{
    font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 15px;
    line-height: 25px;
    text-align: center;
    color: #565555;
  }
`
const PartnerButtonWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
`
const LadyWrapper = styled(Box)`
margin-bottom: 52px;
  h2{
font-family: "Cormorant Garamond", serif;
font-style: normal;
font-weight: 400;
font-size: 40px;
line-height: 119.4%;
color: #212121;

margin-bottom:30px ;
  }
  p{

font-family: 'Kumbh Sans';
font-style: normal;
font-weight: 400;
font-size: 15px;
line-height: 25px;
/* or 167% */

color: #565555;


  }
  img{
    width: 100%;
    height: auto;
    object-fit: cover;
    
  }
`
const HotelListWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
`