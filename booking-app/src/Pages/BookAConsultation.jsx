import React from 'react'
import Banner from '../Components/Banner/Banner'
import bannerImg2 from '../assets/bannerImg2.png'
import { ContainerWrapper } from '../Common/ContainerWrapper'
import { Box, Grid, styled, TextField } from '@mui/material'
import BlueButton from '../Components/BlueButton/BlueButton'

function BookAConsultation() {
  return (
    <div>
        <Banner bgImg={bannerImg2} heading="Book a Consultation" />
        <ConsultationWrapper>
          <ContainerWrapper>
            <Grid container spacing={5} >
              <Grid size = {{md:6}} sx={{
                bgcolor:"#08A1DC"
              }}>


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
                

              </Grid>
              <Grid size = {{md:6}} >
                
              </Grid>
            </Grid>
          </ContainerWrapper>
        </ConsultationWrapper>
    </div>
  )
}

export default BookAConsultation
const ConsultationWrapper = styled(Box)`
  margin-top:174px;
  margin-bottom:104px ;
`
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
    padding: 72px 22px 52px 22px;
    
    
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