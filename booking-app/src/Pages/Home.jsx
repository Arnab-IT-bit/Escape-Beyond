import { Box, Grid, styled } from '@mui/material'
import React from 'react'
import HomeBanner from '../Components/HomeBanner/HomeBanner'
import Footer from '../Components/Footer/Footer'
import Form from '../Components/Form/Form'
import Slider from '../Components/Slider/Slider'
import HeadingWrapper from '../Common/HeadingWrapper'
import blogCardImg1 from '../assets/blogCardImg1.png'
import blogCardImg2 from '../assets/blogCardImg2.png'
import blogCardImg3 from '../assets/blogCardImg3.png'
import BlogCard from '../Components/BlogCard/BlogCard'
import { ContainerWrapper } from '../Common/ContainerWrapper'
import BlueButton from '../Components/BlueButton/BlueButton'
import { Link } from 'react-router-dom'
import Header from '../Components/Header/Header'
import DestCard1 from '../assets/DestCard1.png'
import DestCard2 from '../assets/DestCard2.png'
import DestCard3 from '../assets/DestCard3.png'
import DestCard4 from '../assets/DestCard4.png'
import CardDest from '../Components/CardDest/CardDest'
import waveyBanner from '../assets/waveyBackground.png'
import lady from '../assets/lady.png'
import { useQueries, useQuery } from '@tanstack/react-query'
import { getBlogs, getCards, getIntro } from '../apis/apis'

const API_URL = process.env.REACT_APP_API_URL;
export default function Home() {

  // const destinations = [
  //   {
  //     image : DestCard1,
  //     heading : "Bali, Indonesia",
  //     desc : "Experience the serenity of Ubud's lush landscapes, indulge in luxurious spa treatments, and immerse yourself in Balinese culture through traditional ceremonies and yoga retreats."
  //   },
  //   {
  //     image : DestCard2,
  //     heading : "Amalfi Coast, Italy",
  //     desc : "Discover the beauty of the Mediterranean coastline while indulging in exquisite Italian cuisine, exploring charming coastal villages, and rejuvenating with scenic hikes and rejuvenating spa treatments"
  //   },
  //   {
  //     image : DestCard3,
  //     heading : "Costa Rica",
  //     desc : "Immerse yourself in the tropical paradise of Costa Rica, where wellness retreats offer yoga, meditation, and eco-friendly adventures amidst stunning rainforests and pristine beaches."
  //   },
  //   {
  //     image : DestCard4,
  //     heading : "Kyoto, Japan",
  //     desc : "Delve into the tranquility of Kyoto's ancient temples and gardens, experience traditional tea ceremonies, and enjoy the art of Japanese cuisine as you explore the city's rich cultural heritage."
  //   },

  // ] 
  const {data:destinations} = useQuery({
    queryKey: ["destinations"],
    queryFn: async() => {
      const res = await getCards();
      return res.data.dest;
    }
  })

  // const blog_cards = [
  //   {
  //     card_image : blogCardImg1,
  //     date : "15 Feb, 2023",
  //     heading:"Mauris dictum, elit et consequat condimentum,",
  //     desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ligula vitae fringilla feugiat. "
  //   },
  //   {
  //     card_image : blogCardImg2,
  //     date : "15 Feb, 2023",
  //     heading:"Mauris dictum, elit et consequat condimentum,",
  //     desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ligula vitae fringilla feugiat. "
  //   },
  //   {
  //     card_image : blogCardImg3,
  //     date : "15 Feb, 2023",
  //     heading:"Mauris dictum, elit et consequat condimentum,",
  //     desc : "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ligula vitae fringilla feugiat. "
  //   }
  // ]
  const { data: blog_cards} = useQuery({
    queryKey: ["blogCards"],
    queryFn: async() => {
      const res = await getBlogs()
      return res.data.blogs
    }
  })
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const day = date.getDate();
    const month = date.toLocaleString("en-us",{month:"short"});
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
  }
  const {data: intro}  = useQuery({
    queryKey:["Intro"],
    queryFn: async() => {
      const res = await getIntro()
      return res.data.intro[0]
    }
  })
  return (
    <HomeWrapper>
      <HomeBanner/>

      <BelowBannerWrapper>
        <ContainerWrapper>
          <p className='subHeading'>
              Welcome to Escape Beyond Travel,
          </p>
          
          <MainHeadingWrapper>
            <HeadingWrapper heading={intro?.heading} color="#212121" />
          </MainHeadingWrapper>
          <BelowParaWrapper>
              <p>
                {intro?.description}
              </p>
          </BelowParaWrapper>

           <ButtonWrapper>
          
            <BlueButton text= "Learn More" link_to="/" />
          
          </ButtonWrapper>
          
        </ContainerWrapper>
      </BelowBannerWrapper>

      <ContainerWrapper>

        

        <BeyondTravelWrapper>
          <TravelHeaderWrapper>
            <HeadingWrapper heading="Beyond travel destinations" color = "#212121" />
            
              <BlueButton text="View All Destination" link_to="/destination_listing" />
            
          </TravelHeaderWrapper>
          <Grid container spacing={4.625}  alignItems="stretch" >

            {
              destinations?.slice(0,4).map((item, index) => (
                <Grid size={{md:3}} key={index} >

                  <CardDest image={`${API_URL}/uploads/destCards/${item.image}`} heading={item.heading} desc={item.desc} />

                </Grid> 
              ))
            }

          </Grid>
          
        </BeyondTravelWrapper>

        <AboutMeWrapper>
          
          <AboutHeaderWrapper>
            <HeadingWrapper heading="About Me" color="#212121"/  >
          </AboutHeaderWrapper>
          
            <Grid container spacing={6} >
              <Grid  size={{md:6}}>
                <img src={lady} alt=""  />
              </Grid>
              <Grid  size={{md:6}} >
                <LadyHeadingWrapper>
                  <h2 className="greetings">
                    Hello, and welcome!
                  </h2>
                  <h2 className="name">
                      I am Jacqueline Rogers
                  </h2>
                </LadyHeadingWrapper>
              
                <ParaWrapper>
                    <p style={{marginBottom : "25px"}}>
                    the Owner and Travel Advisor of Escape Beyond Travel. With a background in education and a burning desire to create extraordinary experiences, I founded this company with a clear purpose in mind: to offer a gateway to escape the ordinary and venture beyond the boundaries of everyday life.
                  </p>
                  <p>
                    As a former educator, I witnessed firsthand the immense value of broadening one's horizons and embracing new perspectives. I believe that travel has the power to ignite our curiosity, inspire personal growth, and provide a much-needed respite from our demanding lives. That is why I decided to channel my passion for exploration into creating a travel agency that goes beyond traditional itineraries and embraces the concept of transformative journeys.
                  </p>
                </ParaWrapper>
              <LadyButtonWrapper>
                <BlueButton text="Learn More" link_to="/about-me" />
                <Link to = "/www.linkedin.in" className='linkedin' >
                  in
                </Link>
              </LadyButtonWrapper>
              </Grid>
            </Grid>
            
              {/* <LadyWrapper>
                <img src={lady} alt="" srcset="" />
              </LadyWrapper> */}

          
            
          
              {/* <LadyRightWrapper>
                <LadyHeadingWrapper>

                </LadyHeadingWrapper>
              
                <ParaWrapper>
                    <p>
                    the Owner and Travel Advisor of Escape Beyond Travel. With a background in education and a burning desire to create extraordinary experiences, I founded this company with a clear purpose in mind: to offer a gateway to escape the ordinary and venture beyond the boundaries of everyday life.
                  </p>
                  <p>
                    As a former educator, I witnessed firsthand the immense value of broadening one's horizons and embracing new perspectives. I believe that travel has the power to ignite our curiosity, inspire personal growth, and provide a much-needed respite from our demanding lives. That is why I decided to channel my passion for exploration into creating a travel agency that goes beyond traditional itineraries and embraces the concept of transformative journeys.
                  </p>
                </ParaWrapper>
              <LadyButtonWrapper>
                <BlueButton text="Learn More" link_to="/about-me" />
                <Link to = "/www.linkedin.in" className='linkedin' >
                  in
                </Link>
              </LadyButtonWrapper>
              </LadyRightWrapper> */}
            
          

        </AboutMeWrapper>
        
        <LatestNewsWrapper>
        <HeadingWrapper heading="Latest news" color="#212121" />
        
          <p className='para' >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis ligula vitae fringilla feugiat. Praesent et ex facilisis, iaculis urna at, mattis felis. Aenean faucibus ut est ut pulvinar.
        </p>
        <Grid container spacing={3.75} >

            {
              blog_cards?.slice(0,3).map((item, index) => (
                <Grid size={{md:4}} key={index} >
                  <BlogCard img={`${API_URL}/uploads/destCards/${item.blogImage}`} date={formatDate(item.createdAt)} heading={item.title} desc={item.description} />
                </Grid>
              ))
            }

        </Grid>
        <ButtonWrapper>
          
            <BlueButton text= "View All Blogs" link_to="/traveling-blog" />
          
        </ButtonWrapper>
        </LatestNewsWrapper>

        


      </ContainerWrapper>
      <Slider/>
      <Form/>
      <Footer/>
    </HomeWrapper>
  )
}
const HomeWrapper = styled(Box)`
  
`
const BelowBannerWrapper = styled(Box)`

  width: 100%;
  
  
  
  background-image: url(${waveyBanner});
  
  background-size: cover;
  
  background-position: center;
  
  background-repeat: no-repeat;
  margin-bottom: 97px;
  
  .subHeading{
font-family: "Cormorant Garamond", serif;
font-style: normal;
font-weight:600;
font-size: 18px;
line-height: 111.9%;

text-align: center;
letter-spacing: 0.215em;

color: #01AEF0;
margin-top: 0;
padding: 72px;



  }
`
const MainHeadingWrapper = styled(Box)`
  max-width: 691px;
  margin: auto;
  margin-bottom: 19px;

`

const BelowParaWrapper = styled(Box)`
  max-width: 873px;
  margin: auto;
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

const SliderWrapper = styled(Box)`
  
`
const LatestNewsWrapper = styled(Box)`

  .para{
    font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 15px;
    line-height: 25px;
    text-align: center;
    color: #565555;
    max-width: 729px;
    margin: auto;
    margin-top: 25px;
    margin-bottom: 33px;
  }
`
const ButtonWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 33px;
  padding-bottom: 72px;
  a{
    text-decoration: none;
  }
`
const BeyondTravelWrapper = styled(Box)`
  
`
const TravelHeaderWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom:55px ;
  
`
const AboutMeWrapper = styled(Box)`
  /* display: flex;
  align-items: center; */
  margin-top: 100px;
  margin-bottom: 160px;
  img{
    height: 497px;
  }
`
const LadyWrapper = styled(Box)`
width: 50%;
 
`
const LadyRightWrapper = styled(Box)`
  width: 50%;
  
  
`
const ParaWrapper = styled(Box)`
  p{
    font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 15px;
    line-height: 25px;
    color: #565555;
  }
`
const LadyButtonWrapper = styled(Box)`
  margin-top: 30px;
  display: flex;
  
  
  
  .linkedin{
    text-decoration: none;
    color: #FFFFFF;
    background-color: #133644;
    padding: 13px 20px;
    font-weight: bold;
    margin-left: 15px;
  }

`
const LadyHeadingWrapper = styled(Box)`
  .greetings{
    font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 300;
    font-size: 27px;
    line-height: 136.4%;
    color: #212121;
    margin-bottom: 5px;
  }
  .name{
    font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 500;
    font-size: 27px;
    line-height: 136.4%;
    color: #212121;
    margin-bottom: 15px;
  }
`
const AboutHeaderWrapper = styled(Box)`
  margin: 102px 0 104px 0;
`