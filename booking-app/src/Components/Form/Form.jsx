import { Box, Grid, styled, TextField } from '@mui/material'
import React from 'react'
import formImg from '../../assets/formImg.png'
import HeadingWrapper from '../../Common/HeadingWrapper'
import BlueButton from '../BlueButton/BlueButton'
import { ContainerWrapper } from '../../Common/ContainerWrapper'
import leaf from '../../assets/leaf1.png'


function Form() {
  return (
    <FormWrapper>
        <LeftWrapper>
            
               <LaefWrapper>
                <img src={leaf} alt="" srcset="" />
               </LaefWrapper>
                    <FormInnerWrapper>
                        <h2>
                             Get started today
                        </h2>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elitusce convallis
                        </p>
                        <Grid container rowSpacing={1} columnSpacing={2}>
                            <Grid item xs = {12} md = {6} >
                                <StyledInput
                                
                                    variant="standard"
                                    placeholder='First name'
                                    sx={{width:"250px"}}
                                
                                />
                            </Grid>
                            <Grid item xs = {12} md = {6} >
                                <StyledInput
                                
                                    variant="standard"
                                    placeholder='Last name'
                                    sx={{width:"250px"}}
                                
                                />
                            </Grid>
                            <Grid item xs = {12} md = {6} >
                                <StyledInput
                                
                                    variant="standard"
                                    placeholder='Phone'
                                    sx={{width:"250px"}}
                                
                                />
                            </Grid>
                            <Grid item xs = {12} md = {6} >
                                <StyledInput
                                
                                    variant="standard"
                                    placeholder='Email'
                                   sx={{width:"250px"}}
                                
                                />
                            </Grid>
                            
                            
                        </Grid>
                        
                        <StyledInput
                        
                            variant="standard"
                            placeholder='Message'
                            multiline
                            rows={2}
                            fullWidth
                            sx={{width:"516px"}}
                        
                        />
                        
                
                        <SubmitButtonWrapper>
                            <BlueButton text="Submit Now" />
                        </SubmitButtonWrapper>
                    </FormInnerWrapper>
                
            
        </LeftWrapper>
        <RightWrapper>
            <img src={formImg}alt="" srcset="" />
        </RightWrapper>
    </FormWrapper>
  )
}

export default Form
const FormWrapper = styled(Box)`
    display: flex;
    
    
    
`
const LeftWrapper = styled(Box)`
    background-color: #0F2F3C;
    width: 50%;
    
    position: relative;
    
    
`
const RightWrapper = styled(Box)`
    width: 50%;
    img{
        height: 100%;
    }
`
// const FormBodyWrapper = styled(Box)`
    
// `
const StyledInput = styled(TextField)`
    /* width: 100%; */
    
    .MuiInputBase-root{
        width: 100%;
    }
    .MuiInputBase-input{
        color: #FFFFFF;
        font-family: "Cormorant Garamond", serif;
        font-size: 20px;
        font-weight: 400px;
        line-height: 25.5px;
        padding-bottom:25px ;
        padding-top: 20px;
        
        width: 100%;
    }
    .MuiInputBase-input::placeholder{
        color: rgba(255,255,255,0.7);
        opacity: 1;
    }
    .MuiInput-underline:before{
        border-bottom: 1px solid rgba(255,255,255,0.15);
    }
    .MuiInput-underline:hover:not(.Mui-disabled):before{
        border-bottom: 1px solid rgba(255,255,255,0.3);
    }
    .MuiInput-underline:after{
        border-bottom: 1px solid #FFFFFF;
    }
`
const FormInnerWrapper = styled(Box)`
    width: 100%;
    max-width: 540px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 32px;
    h2{
        font-family: 'Cormorant Garamond', serif;
        font-style: normal;
        font-weight: 400;
        font-size: 40px;
        line-height: 95.13%;
        color: #FFFFFF;
    }
    p{
        font-family: 'Kumbh Sans';
        font-style: normal;
        font-weight: 400;
        font-size: 15px;
        line-height: 25px;
        color: #FFFFFF;
    }
`
const SubmitButtonWrapper = styled(Box)`
    margin-top: 34px;
`
const LaefWrapper = styled(Box)`
    position: absolute;
    left: 0;
    bottom: 0;
    img{
        max-width: 200px;
        background: transparent;
        opacity: 10%;
        width: 266px;
    }
`
