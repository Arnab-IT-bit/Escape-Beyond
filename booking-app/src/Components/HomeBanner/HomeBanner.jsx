import { Box, styled } from '@mui/material'
import React from 'react'
import HomeBannerImg from '../../assets/homebanner.png'
import Header from '../Header/Header'
import { ContainerWrapper } from '../../Common/ContainerWrapper'
import HeadingWrapper from '../../Common/HeadingWrapper'
import { useQuery } from '@tanstack/react-query'
import { getHero } from '../../apis/apis'
const API_URL = process.env.REACT_APP_API_URL;
function HomeBanner() {
    const {data : hero,error,loading } = useQuery({
        queryKey:["Hero"],
        queryFn: async() => {
            const res = await getHero();
            return res.data.Hero[0]
        }
    })
  return (
    <HomeBannerWrapper style={{width: "100%",

    height: "100vh",

    backgroundImage: `url(${API_URL}/uploads/destCards/${hero?.bannerImage})`,
    backgroundSize:"cover",

    backgroundPosition:"center",
    backgroundRepeat:'no-repeat'

    }}>
        <ContainerWrapper>
            <HeaderWrapper>
                <Header/>
            </HeaderWrapper>
            <TextWrapper>
                <p className="luxery">
                {hero?.smallHeading}
            </p>
            <HomeBannerHeadingWrapper>
                <HeadingWrapper heading={hero?.mainHeading} color='#FFFFFF' />
            </HomeBannerHeadingWrapper>
            <p className="quote">
                {hero?.subHeading}
            </p>
            </TextWrapper>
        </ContainerWrapper>
    </HomeBannerWrapper>
  )
}

export default HomeBanner
const HomeBannerWrapper = styled(Box)`
    
    
`
const InsideBannerWrapper = styled(Box)`
    
    
`
const HeaderWrapper = styled(Box)`
    
`
const HomeBannerHeadingWrapper = styled(Box)`
    margin: 15px 205px;
`
const TextWrapper = styled(Box)`
    
    .luxery{
        font-family:  "Cormorant Garamond", serif;

        font-style: normal;
        font-weight: 400;
        font-size: 18px;
        line-height: 111.9%;
        text-align: center;
        letter-spacing: 0.215em;
        color: #FFFFFF;
        margin:60px 381px 0 381px;
    }
    /* .bannerh1{
        font-family:  "Cormorant Garamond", serif;

        font-style: normal;
        font-weight: 400;
        font-size: 50px;
        line-height: 111.9%;
        text-align: center;
        color: #FFFFFF;
        margin: 15px 205px;
        text-align: center;
    } */
    .quote{
        font-family:  "Kumbh Sans", sans-serif;
        font-style: normal;
        font-weight: 500;
        font-size: 20px;
        line-height: 151.4%;
        text-align: center;
        color: #FFFFFF;
        margin: 23px 266px 0px 226px;
    }

`