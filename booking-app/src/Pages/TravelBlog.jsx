import React from 'react'
import bannerImg3 from '../assets/bannerImg3.png'
import Banner from '../Components/Banner/Banner'
import Form from '../Components/Form/Form'
import Slider from '../Components/Slider/Slider'
import { ContainerWrapper } from '../Common/ContainerWrapper'
import { Box, Grid, styled } from '@mui/material'
import blogCardImg1 from '../assets/blogCardImg1.png'
import blogCardImg2 from '../assets/blogCardImg2.png'
import blogCardImg3 from '../assets/blogCardImg3.png'
import BlogCard from '../Components/BlogCard/BlogCard'
import { useQuery } from '@tanstack/react-query'
import { getBlogs } from '../apis/apis'


const API_URL = process.env.REACT_APP_API_URL;
function TravelBlog() {
  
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
  return (
    <div>
        <Banner bgImg={bannerImg3} heading="Travel Blog" subHeading="Welcome to Escape Beyond Travel, where unforgettable journeys meet personalized luxury." />

        <TravelBlogWrapper>
          <ContainerWrapper>
            <Grid container spacing={8.75} >
            <Grid size = {{md:8}} >
              <Grid container spacing={3}>
                {
              blog_cards?.map((item, index) => (
                <Grid size={{md:6}} key={index} >
                  <BlogCard img={`${API_URL}/uploads/destCards/${item.blogImage}`} date={formatDate(item.createdAt)} heading={item.title} desc={item.description} />
                </Grid>
              ))
            }
              </Grid>
            </Grid>
            <Grid size = {{md:4}} >

            </Grid>
            </Grid>
          </ContainerWrapper>
        </TravelBlogWrapper>

        <Slider/>
        <Form/>
    </div>
  )
}

export default TravelBlog
const TravelBlogWrapper = styled(Box)`
  margin-top: 100px;
  margin-bottom: 115px;
`
