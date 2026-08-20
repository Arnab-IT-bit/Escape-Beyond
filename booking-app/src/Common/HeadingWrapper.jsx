import { Box, styled } from '@mui/material'
import React from 'react'

function HeadingWrapper({heading, color}) {
  return (
    <StyledHeadingWrapper color = {color}>
        <h1>
            {heading}
        </h1>
    </StyledHeadingWrapper>
  )
}

export default HeadingWrapper

const StyledHeadingWrapper = styled(Box)(({color})=>({
    h1:{
        color: color,
        fontFamily: '"Cormorant Garamond", serif',
        fontStyle: "normal",
        fontWeight: 400,
        fontSize: "50px",
        lineHeight: "111.9%",
        textAlign: "center",
        // margin: "15px 205px",
        margin:"0"
    },
}))