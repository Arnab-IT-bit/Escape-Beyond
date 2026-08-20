import React from 'react'
import { ContainerWrapper } from '../../Common/ContainerWrapper'
import HeadingWrapper from '../../Common/HeadingWrapper'
import Header from '../Header/Header'
import { Box, styled } from '@mui/material'

function Banner({heading, subHeading, bgImg}) {
  return (
    <BannerWrapper bgImg = {bgImg}>
      <ContainerWrapper>
        <Header/>
        <TextWrapper>
          <InnerTextWrapper sx={{mb: subHeading ? "189px" : "249px"}}>
            <HeadingWrapper heading={heading} color='#FFFFFF' />
        {
          subHeading && (
            <p className='banner_desc' >
              {subHeading}
            </p>
          )
        }
          </InnerTextWrapper>
        </TextWrapper>
      </ContainerWrapper>
    </BannerWrapper>
  )
}

export default Banner

const BannerWrapper = styled(Box)(({bgImg})=>({
  width: "100%",
  backgroundImage: `url(${bgImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  ".banner_desc": {
    fontFamily: '"Kumbh Sans", sans-serif',
    fontStyle: "normal",
    fontWeight: 500,
    fontSize: "20px",
    lineHeight: "151.4%",
    textAlign: "center",
    color: "#FFFFFF",
     margin:" 0 266px",
    marginTop:"24px"
  },
}))
const TextWrapper = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
`
const InnerTextWrapper = styled(Box)`
  margin-top: 102px;
  
`