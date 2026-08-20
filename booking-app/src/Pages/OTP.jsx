import { Box, Grid, Stack, style, styled } from '@mui/system'
import React, { useEffect, useState } from 'react'
import loginImg from '../assets/loginImage.png'
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RefreshIcon from "@mui/icons-material/Refresh";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import { Button, Divider, IconButton, TextField, Tooltip, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import OtpInput from '../Components/OtpInput/OtpInput';
import axios from 'axios';
import { useSnackbar } from '../Components/Alerts/SnackbarContext';

const API_URL = process.env.REACT_APP_API_URL;
function OTP() {
  const {showSnackbar} = useSnackbar()
  const navigate = useNavigate()
  const [otp, setOtp] = useState("");
  const email = localStorage.getItem("resetEmail")
  const handleSubmit = async(e) => {
    e.preventDefault()
    try {


      const response = await axios.post(`${API_URL}/api/v1/auth/varify-otp`,{email, otp})
      showSnackbar(response.data.message);
      localStorage.setItem("Otp Varified", "true")
      navigate('/reset-password')
      
    } catch (error) {
      showSnackbar(
      error.response?.data?.message ||
      "OTP verification failed"
    , "error");
    }
  }

  const [min, setMin] = useState(2);
  const [sec, setSec] = useState(59);
  useEffect(() => {
    if(sec == 0 && min == 0) return;
    const timer = setInterval(()=>{
    if(sec > 0){
      setSec(sec-1)
    }
    else if(min > 0){
      setMin(min-1)
      setSec(59)
    }
  },1000);
  return ()=> clearInterval(timer);
  }, [min, sec])
  return (
    <OtpWrapper>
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
        <Grid size={{ xs: 12, md: 6 }} sx={{
            display:'flex',
            alignItems:"center",
            justifyContent:"center"
        }}>
           <Box
        sx={{
          
         
          
          textAlign: "center",
        }}
      >
        {/* Top Icon */}
        <Box
          sx={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            bgcolor: "#E3F2FD",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mx: "auto",
            mb: 3,
          }}
        >
          <MarkEmailReadIcon
            sx={{
              fontSize: 60,
              color: "#1565C0",
            }}
          />
        </Box>

        {/* Heading */}
        <Typography
          variant="h3"
          fontWeight={700}
          gutterBottom
          sx={{
            color:"#0D47A1",
            fontFamily:'"Cormorant Garamond", serif'
          }}
        >
          Enter OTP
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          We've sent a 6-digit OTP to
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            mb: 4,
          }}
        >
          <Typography
          
            sx={{
              color: "#1565C0",
              fontWeight: 600,
            }}
          >
            {email}
          </Typography>

         <IconButton
  component={Link}
  to="/forgot-password"
  size="small"
>
  <EditIcon
    sx={{
      fontSize: 18,
      color: "#1565C0",
    }}
  />
</IconButton>
        </Box>

        <Typography
          color="text.secondary"
          sx={{
            marginBottom:"15px"
          }}

        >
          Please enter the OTP below to verify your email.
        </Typography>

        {/* OTP Boxes */}
        <OtpInput length={6} onOtpSubmit={(enteredOtp) => setOtp(enteredOtp)}/>

        {/* Timer */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            mb: 4,
            marginTop:"15px"
          }}
        >
          <AccessTimeIcon
            sx={{
              color: "#757575",
            }}
          />

          <Typography color="text.secondary" >
            OTP will expire in
          </Typography>

          <Typography
            fontWeight={600}
            color="primary"
          >
             {String(min).padStart(2, "0")}:
              {String(sec).padStart(2, "0")}
          </Typography>
        </Box>

        {/* Verify Button */}
        
        
        <Tooltip title = {!otp ? "Enter valid OTP": ""} >
          <span>
            <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled = {!otp}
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
                    Verify OTP
                  </Button>
          </span>
        </Tooltip>
        

        <Divider sx={{ my: 4 }}>
          or
        </Divider>

        {/* Resend OTP */}
        <Button
          startIcon={<RefreshIcon />}

          sx={{
            textTransform: "none",
            fontSize: "18px",
            mb: 1,
          }}
        >
          Resend OTP
        </Button>

        <br />

        {/* Back To Login */}
        {/* <Button
          component={Link}
          to="/login"
          startIcon={<ArrowBackIcon />}
          sx={{
            textTransform: "none",
            fontSize: "18px",
          }}
        >
          Back to Login
        </Button> */}
      </Box>
        </Grid>
       </Grid> 
    </OtpWrapper>
  )
}

export default OTP
const OtpWrapper = styled(Box)`
    
`