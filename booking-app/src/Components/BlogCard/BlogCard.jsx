import React from 'react'
import blogCardImg1 from '../../assets/blogCardImg1.png'
import calender from '../../assets/calender.png'
import { Box, styled } from '@mui/material'

function BlogCard({img, date, heading, desc}) {
  return (
    <BlogCardWrapper>
        <ImageWrapper>
            <img src={img} alt="" srcset="" />
        </ImageWrapper>
        <CardDescWrapper>
             <DateWrapper>
            
                   <img src={calender} alt="" />
                    <p>{date}</p>
            
            </DateWrapper>
            <CardHeadingWrapper>
                <h3>
                    {heading}
                </h3>
            </CardHeadingWrapper>
            <CardParaWrapper>
                <p>
                    {desc} 
                </p>
            </CardParaWrapper>
        </CardDescWrapper>

    </BlogCardWrapper>
  )
}

export default BlogCard
const BlogCardWrapper = styled(Box)`
    text-align: center;
    /* max-width: 360px; */
    margin-top: 10px;
`
const ImageWrapper = styled(Box)`
    img{
        
    }
`
const CardDescWrapper = styled(Box)`
    text-align: center;
`
const DateWrapper = styled(Box)`
    
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 24px;
    
    img{
        margin-right: 10px;
    }
    p{      
        font-family: 'Kumbh Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        color: #01AEF0;
        margin: 0px;
    }
`
const CardHeadingWrapper = styled(Box)`
    h3{
        font-family: 'Kumbh Sans';
        font-style: normal;
        font-weight: 500;
        font-size: 18px;
        line-height: 22px;
        text-align: center;
        color: #212121;
        margin-top: 15px;
        margin-bottom: 0;
    }
`
const CardParaWrapper = styled(Box)`
    p{
        font-family: 'Kumbh Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 25px;
        text-align: center;
        color: #565555;
        margin: 8px 0 30px 0;
    }
`