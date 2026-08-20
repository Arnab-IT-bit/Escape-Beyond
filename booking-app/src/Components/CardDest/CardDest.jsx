import React from 'react'
import DestCard1 from '../../assets/DestCard1.png'
import Arrow from '../../assets/Line 13.png'
import { Box, styled } from '@mui/material'
import { Link } from 'react-router-dom'
function CardDest({image, heading, desc, onLearnMore}) {
  return (
    <CardDestWrapper>
        <CardImageWrapper>
            <img src={image} alt="" />
        </CardImageWrapper>
        <TextWrapper>
            <h3>
                {heading}
            </h3>
            <p>
                {desc}
            </p>
        </TextWrapper>
        <DetailsWrapper onClick={onLearnMore} >
            {/* <Link to ={`/Destination-Details/${heading}`} > */}
                <p>Learn More</p>
                <img src={Arrow} alt="" srcset="" />
            {/* </Link>  */}
        </DetailsWrapper>
    </CardDestWrapper>
  )
}

export default CardDest

const CardDestWrapper = styled(Box)`
    
    text-align: center;
  height: 100%;

  display: flex;
  flex-direction: column;

`
const CardImageWrapper = styled(Box)`
    
    img{
        width: 100%;
        height: 271px;
    }

`
const TextWrapper = styled(Box)`
        flex: 1;
    h3{
        font-family: "Cormorant Garamond", serif;
        font-style: normal;
        font-weight: Bold;
        font-size: 20px;
        line-height: 27px;
        text-align: center;
        color: #212121;
        margin-top: 23px;
        margin-bottom: 8px;
    }
    p{



        font-family: "Kumbh Sans", sans-serif;
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 22px;
        margin-top: 0;
        text-align: center;
        margin-bottom: 35px;
        color: #565555;


    }

`
const DetailsWrapper = styled(Box)`

    
        
        margin-top: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        
    
    p{
      

        font-family: "Kumbh Sans", sans-serif;
        font-weight: 500;
        font-style: Medium;
        font-size: 15px;
        color: #01AEF0;
        line-height: 100%;
        letter-spacing: 0%;
        text-align: center;
        margin: 0;
        padding-right: 8px;
    }
`