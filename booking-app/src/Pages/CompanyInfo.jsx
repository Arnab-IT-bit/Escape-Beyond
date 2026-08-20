import React from 'react'
import bannerImg2 from '../assets/bannerImg2.png'
import Banner from '../Components/Banner/Banner'
import Form from '../Components/Form/Form'
import Slider from '../Components/Slider/Slider'
import { ContainerWrapper } from '../Common/ContainerWrapper'
import { Box, Grid, styled } from '@mui/material'
import image from '../assets/Slider3.png'
function CompanyInfo() {
  return (
    <div>
        <Banner bgImg={bannerImg2} heading="About Escape Travel" subHeading="Welcome to Escape Beyond Travel, where unforgettable journeys meet personalized luxury." />
        <ContainerWrapper >
          <CompanyInfoWrapper>
            <Grid container spacing={8}>
            <Grid size = {{xs:12 , md:6}} >
              <LeftWrapper>
                  <h2>
                    We understand that life can get overwhelming, especially for professionals who have dedicated themselves to their careers.
                  </h2>
                  <p>
                    That's why we're here to offer you a unique way to refresh, rejuvenate, and embark on extraordinary travel experiences.
                  </p>
                  <img src={image} alt="" srcset="" />
              </LeftWrapper>
            </Grid>
            <Grid size = {{xs:12 , md:6}} >
              <RightWrapper>
                <p>
                  We believe that travel is a powerful tool for personal well-being and a source of endless inspiration. As a former educator, I have witnessed firsthand the transformative impact of exploration and stepping outside our comfort zones. With a deep understanding of your needs and desires, I have crafted a travel agency specifically tailored to professionals like you, who seek a break from the daily grind and an opportunity to indulge in the world's most enchanting destinations.
                </p>
                <p>
                    Our philosophy centers around the idea that life is too short to settle for ordinary experiences. We curate bespoke itineraries that go beyond the typical tourist hotspots, taking you on a journey of discovery and self-discovery. From majestic landscapes to vibrant cultures, our handpicked destinations offer an escape from the everyday, inviting you to immerse yourself in new perspectives and embrace the magic of the unknown.
                </p>
                <p>
                  As a luxury travel advisor, I am committed to providing you with unparalleled service and attention to detail. Each itinerary is carefully crafted to reflect your preferences, interests, and desires, ensuring that every moment of your trip is tailored to your unique taste. Whether you crave adventure, cultural exploration, or pure relaxation, we will design an experience that exceeds your expectations.
                </p>
                <p>
                  With Escape Beyond Travel, you can trust that every aspect of your journey will be meticulously planned, from luxury accommodations to exclusive dining experiences. We collaborate with a network of trusted partners around the world, ensuring that you have access to the finest accommodations, top-notch guides, and insider recommendations. We take care of the logistics, allowing you to fully immerse yourself in the joy of travel, free from stress and worries. <br />
                  It's time to prioritize your well-being and embark on a journey of self-renewal. Let us be your guide as you reconnect with your passions, discover hidden treasures, and create lasting memories. With us, the world is yours to explore, and we can't wait to accompany you on this transformative adventure.
                </p>
                <p>
                  Indulge in the luxury of travel and let us redefine your journey to wellness. Contact us today to start planning the trip of a lifetime.
                </p>
              </RightWrapper>
            </Grid>
          </Grid>
          
          </CompanyInfoWrapper>
        </ContainerWrapper>
        <Slider/>
        <Form/>
    </div>
  )
}

export default CompanyInfo

const CompanyInfoWrapper = styled(Box)`
  margin: 109px 0 140px 0;
`

const LeftWrapper = styled(Box)`
height: 100%;
  display: flex;
  flex-direction: column;
  h2{
font-family: "Cormorant Garamond", serif;
font-style: normal;
font-weight: 400;
font-size: 40px;
line-height: 119.4%;
color: #212121;
margin-bottom: 26px;
  }
  img{
    width: 100%;
    flex: 1;
    object-fit: cover;
    object-position: top;
    display: block;
  }
  p{
font-family: 'Kumbh Sans';
font-style: normal;
font-weight: 400;
font-size: 15px;
line-height: 25px;
color: #565555;
margin-bottom: 42px;

  }
`
const RightWrapper = styled(Box)`
    p{
font-family: 'Kumbh Sans';
font-style: normal;
font-weight: 400;
font-size: 15px;
line-height: 25px;
color: #565555;
margin-bottom: 17px;

  }
`