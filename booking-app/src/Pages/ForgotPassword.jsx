import { Box, Button, Grid, styled, TextField, Tooltip, Typography } from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'
import loginImg from '../assets/loginImage.png'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useSnackbar } from '../Components/Alerts/SnackbarContext'

const API_URL = process.env.REACT_APP_API_URL;
function ForgotPassword() {
  const {showSnackbar} = useSnackbar()

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const handleChange = (e) => {
    setEmail(e.target.value)
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${API_URL}/api/v1/auth/forgot-password`, {email});
      // store the email that would be given by the user in the forgot password page
      localStorage.setItem("resetEmail", email)
      console.log(response)
      showSnackbar("otp has been sent")
      navigate("/otp-generate")
    } catch (error) {
      console.log(error)
      showSnackbar(
        error.response?.data?.message || 
        "something went wrong"
      );
    }
  }

  const emailRef = useRef(null)
  useEffect(()=> {
    if(emailRef.current)
      emailRef.current.focus()
  })

  return (
    <ForgotPasswordWrapper>
        <Grid container spacing={5} sx={{minHeight:"100vh"}}>
            <Grid size={{ xs: 12, md: 6 }} sx={{ p: 0 }}>
                      <Box
                      component="img"
                      src={loginImg}
                      alt="Escape Beyond"
                      sx={{
                        width: "100%",
                        height: "100vh",
                        objectFit: "cover",
                        objectPosition: "left center", 
                        display: {
                          xs: "none",
                          md: "block",
                        },
                      }}
                    />
            </Grid>
            <Grid size = {{xs:12, md:6}} sx={{
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center"
                 }}>
                 <Box>
                    <Typography
                                variant="h3"
                             fontWeight="700"
                             
                             gutterBottom
                             sx={{
                               color:"#0D47A1",
                               fontFamily:'"Cormorant Garamond", serif'
                             }}
                             >
                               Reset Password
                    </Typography>
                    <Typography
                                variant="body1"
                                color="text.secondary"
                                mb={4}
                                sx={{
                                  color:"#565555",
                                  fontFamily:"Kumbh Sans",
                                  maxWidth:"400px",
                                  mb:"20px"
                                }}
                              >
                                Enter the email associated with your accout. We will email you the varification code to reset your password
                    </Typography>
                    <TextField
                                fullWidth
                                label="Email Address"
                                margin="normal"
                                inputRef={emailRef}
                                name='email'
                                value={email}
                                onChange={handleChange}
                                
                    />
                  <Tooltip title = {!email? "Enter your email" : ""} >
                    <span>
                      <Button
            fullWidth
            variant="contained"
            onClick={handleSubmit}
            disabled = {!email}
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 2,
              background:
                "linear-gradient(90deg,#1565C0,#42A5F5)",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Continue
          </Button>
                    </span>
                  </Tooltip>
                 </Box>
            </Grid>
        </Grid>
    </ForgotPasswordWrapper>
  )
}

export default ForgotPassword

const ForgotPasswordWrapper = styled(Box)`
    
`