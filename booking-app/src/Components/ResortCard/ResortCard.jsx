import React from 'react'
import resortImg1 from '../../assets/resortCard1.png'
import { Box, styled } from '@mui/material'
function ResortCard({image, heading, text}) {
  return (
    <ResortCardWrapper>
        <ImageWrapper>
            <img src={image} alt="" srcset="" />
        </ImageWrapper>
        <DescriptionWrapper>
            <h3> {heading} </h3>
            <p>
                {text}
            </p>
        </DescriptionWrapper>
    </ResortCardWrapper>
  )
}

export default ResortCard
const ResortCardWrapper = styled(Box)`
    max-width: 360px;
    margin-top: 10px;
    margin-bottom: 10px;
`
const ImageWrapper = styled(Box)`
    aspect-ratio: 80/49;
    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`
const DescriptionWrapper = styled(Box)`
    h3{
        font-family: "Cormorant Garamond", serif;
        font-style: normal;
        font-weight: 600;
        font-size: 20px;
        line-height: 27px;
        color: #212121;
        margin-top: 20.25px;
        margin-bottom: 0px;
    }
    p{
        font-family: 'Kumbh Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 15px;
        line-height: 25px;
        color: #565555;
        margin-top: 6.5px;
        margin-bottom: 10px;
    }
`