import { Box, styled } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useRef } from 'react';

function OtpInput({length=6, onOtpSubmit}) {
    const [otp, setOtp] = useState(new Array(length).fill(""));
    // we want whenever the user redirectt to otp page it will focus on the otp box
    const inputRefs = useRef([])

    useEffect(()=> {
        if(inputRefs.current[0]){
            inputRefs.current[0].focus()
        }
    },[])//  this empty dependency array help to move forward

    const handleChange = (index, e) =>{
        const value = e.target.value;
        if(isNaN(value)) {return};
        const newOtp = [...otp];
        //allow only one input 
        newOtp[index] = value.substring(value.length-1);
        setOtp(newOtp)
        // submit trigger
        const combinedOtp = newOtp.join("");
        if(combinedOtp.length === length) onOtpSubmit(combinedOtp)

        // move to the next input box if current field is filled
        if(value && index < length-1 && inputRefs.current[index+1]){
            inputRefs.current[index+1].focus()
        }
    }
    const handleClick = (index) => {

    }
    const handleClickDown = (index,e) => {
        if(e.key === "Backspace" && !otp[index] && index>0 && inputRefs.current[index-1]){
            
            inputRefs.current[index-1].focus()
        }
    }
  return (
    <OtpInputWrapper>
        {
            otp.map((value, index)=>{
                return <input
                
                key={index}
                type='text'value={value}
                onChange={(e) => handleChange(index,e)}
                onClick={() => handleClick(index)}
                onKeyDown={(e) => handleClickDown(index,e)}
                ref={(input) => (inputRefs.current[index] = input)}
                className='otp-box'
                />
                
            })
        }
    </OtpInputWrapper>
  )
}

export default OtpInput
const OtpInputWrapper = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;

  .otp-box {
    width: 55px;
    height: 55px;
    border: 2px solid #dbe3ef;
    border-radius: 12px;
    font-size: 1.4rem;
    font-weight: 600;
    text-align: center;
    outline: none;
    transition: all 0.25s ease;
    background: #ffffff;
    color: #1f2937;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  }

  .otp-box:hover {
    border-color: #1976d2;
  }

  .otp-box:focus {
    border-color: #1976d2;
    box-shadow: 0 0 0 4px rgba(25, 118, 210, 0.15);
    transform: translateY(-2px);
  }

  

  
`;