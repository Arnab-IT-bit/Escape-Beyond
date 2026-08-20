import React from 'react'
import 'swiper/css';
import 'swiper/css/autoplay';

import img1 from '../../assets/Slider1.png'
import img2 from '../../assets/Slider2.png'
import img3 from '../../assets/Slider3.png'
import img4 from '../../assets/Slider4.png'
import img5 from '../../assets/Slider5.png'
import img6 from '../../assets/Slider6.png'

import { Box, styled } from '@mui/material';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

function Slider() {

  const images = [
    {
      img: img1,
      link: "https://www.instagram.com/"
    },
    {
      img: img2,
      link: "https://www.instagram.com/"
    },
    {
      img: img3,
      link: "https://www.instagram.com/"
    },
    {
      img: img4,
      link: "https://www.instagram.com/"
    },
    {
      img: img5,
      link: "https://www.instagram.com/"
    },
    {
      img: img6,
      link: "https://www.instagram.com/"
    },

    
    {
      img: img1,
      link: "https://www.instagram.com/"
    },
    {
      img: img2,
      link: "https://www.instagram.com/"
    },
    {
      img: img3,
      link: "https://www.instagram.com/"
    },
    {
      img: img4,
      link: "https://www.instagram.com/"
    },
    {
      img: img5,
      link: "https://www.instagram.com/"
    },
    {
      img: img6,
      link: "https://www.instagram.com/"
    },
  ];

  return (

    <OuterSliderWrapper>
      <SliderWrapper>

        <h1>
            Follow us on Instagram
        </h1>

      <Swiper
        modules={[Autoplay]}

        slidesPerView={6}
        spaceBetween={2}

        loop={true}

        speed={3000}

        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}

        allowTouchMove={false}
      >

        {images.map((item, index) => (

          <SwiperSlide key={index}>

            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={item.img} alt="" />
            </a>

          </SwiperSlide>

        ))}

      </Swiper>

    </SliderWrapper>
    </OuterSliderWrapper>
  )
}

export default Slider
const OuterSliderWrapper  = styled(Box)`
  width: 100%;
  padding: 80px 0;

  background: linear-gradient(
    to bottom,
    #ffffff 0%,
    #ffffff 55%,
    #EDFAFF 55%,
    #EDFAFF 100%
  );
`
const SliderWrapper = styled(Box)`

    width: 100%;
    max-width: 1442px;
    margin: 0 auto;
    padding: 0 12px;
    h1{
      

font-family: "Cormorant Garamond", serif;
font-style: normal;
font-weight: 400;
font-size: 40px;
line-height: 119.4%;
text-align: center;
margin-bottom: 57px;

color: #212121;


    }
//Internal swiper.js class
    .swiper-wrapper{
        transition-timing-function: linear !important;
    }

    img{
        width: 100%;
        height: 261px;
        object-fit: cover;
        display: block;
        cursor: pointer;
    }

`;