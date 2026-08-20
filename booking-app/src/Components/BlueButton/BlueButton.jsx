import { Box, styled } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'


function BlueButton({text ,  link_to , onClick}) {
  return (
    <ButtonWrapper>
      {
    link_to ? (
        <Link to={link_to}>
            <BlueButtonWrapper>
                <p>{text}</p>
            </BlueButtonWrapper>
        </Link>
    ) : (
        <BlueButtonWrapper onClick={onClick}>
            <p>{text}</p>
        </BlueButtonWrapper>
    )
} 
    </ButtonWrapper>
  )
}

export default BlueButton

const ButtonWrapper = styled(Box)`
  a{
    text-decoration: none;
  }
`

const BlueButtonWrapper = styled(Box)`
    background: #01AEF0;
    width: fit-content;
    padding: 13px 18px;

    cursor: pointer;

    transition: all 0.3s ease;

    border: 1px solid #01AEF0;
    border-radius: 50px;

    p {
        font-size: 16px;
        color: #FFFFFF;
        margin: 0;

        transition: all 0.3s ease;
    }

    
`