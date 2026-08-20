import { Box, styled } from '@mui/material'
import React from 'react'

export default function SmallCards({icon, header, number, growth, bgColor, iconColor}) {
  return (
    <SmallCardWrapper>
        <IconWrapper bgcolor={bgColor} iconColor = {iconColor} >
            {icon}
        </IconWrapper>
        <RightWrapper>
            <h2>{header}</h2>
            <p className='num'>{number}</p>
            <p className='growth'>{growth}</p>
        </RightWrapper>
    </SmallCardWrapper>
  )
}
const SmallCardWrapper = styled(Box)`
    display: flex;
    align-items: center;
    padding: 10px;
    border-radius: 15px;
    
    background: #fff;
        
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.11);
`

const IconWrapper = styled(Box)(({ bgColor, iconColor }) => ({
  backgroundColor: bgColor,
  width: "50px",
  height: "50px",
  borderRadius: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight:"10px",

  "& svg": {
    color: iconColor,
    fontSize: "28px",
  },
}));
const RightWrapper = styled(Box)`
    h2{
        font-size: 14px;
        font-weight: bold;
    }
    .num{
        font-size: 20px;
        font-weight: bold;
    }
    .growth{
        color: green;
        font-size: 14px;
    }
`