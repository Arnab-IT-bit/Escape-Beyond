import { Box, styled ,IconButton, Grid, Typography, TextField, InputAdornment, FormControlLabel, Checkbox, Button, Divider, Tooltip} from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'
import loginImg from '../assets/loginImage.png'
import { useGoogleLogin } from '@react-oauth/google'
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import AppleIcon from "@mui/icons-material/Apple";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useLocation, useNavigate } from "react-router-dom";
import { useSnackbar } from '../Components/Alerts/SnackbarContext';


const API_URL = process.env.REACT_APP_API_URL;
function Login() {
  const {showSnackbar} = useSnackbar()
    // navigation to home page after login
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormdata] = useState({
      email: "",
      password:"",
  })

  const handleChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit  = async(e) => {
    e.preventDefault()
    try {
      
      const response = await axios.post(`${API_URL}/api/v1/auth/login`, formData)
      console.log("Login Response:", response.data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      console.log("Saved Token:", localStorage.getItem("token"));
      console.log("Saved User:", localStorage.getItem("user"));
      showSnackbar("Signin successful")
      navigate(from, { replace: true });
    } catch (error) {
      console.log(error)
      showSnackbar(
        error.response?.data?.message || 
        "something went wrong"
      );
    }
  }



  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef(null)
  useEffect(()=>{
    if(emailRef.current)
      emailRef.current.focus()
  },[emailRef])
  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log(tokenResponse)
    },
    onError: ()=>{
      console.log("Login Failed")
    }
  })



  const from = location.state?.from?.pathname || "/" /* it store the page route from where user has come to the login page */
  return (
    <LoginWrapper>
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
        <Grid size = {{md:6}} sx={{
          display:"flex",
          alignItems:"center",
          justifyContent:"center"
        }} >

          <Box component='form' >
            <Typography
               variant="h3"
            fontWeight="700"
            
            gutterBottom
            sx={{
              color:"#0D47A1",
              fontFamily:'"Cormorant Garamond", serif'
            }}
            >
              Welcome Back!
            </Typography>
             <Typography
            variant="body1"
            color="text.secondary"
            mb={4}
            sx={{
              color:"#565555",
              fontFamily:"Kumbh Sans"
            }}
          >
            Sign in to continue your journey
          </Typography>
          <TextField
            fullWidth
            label="Email Address"
            name='email'
            margin="normal"
            inputRef={emailRef}
            value={formData.email}
            onChange={handleChange}           
          />
          
          <TextField
            fullWidth
            label="Password"
            margin="normal"
            name='password'
            value={formData.password}
            onChange={handleChange}
            
            type={showPassword ? 'text' : 'password'}   
            slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        edge="end"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <VisibilityIcon />
                        ) : (
                          <VisibilityOffIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
          />
          <Box sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 1,
            }} >

              <FormControlLabel control={<Checkbox/>} label = "Remember me" sx={{color:"#565555",
              fontFamily:"Kumbh Sans"}}/ >
              <Link to="/forgot-password" style={{
                textDecoration:"none"
              }} >
              
              <Typography sx={{
                color: "#1976d2",
                cursor: "pointer",
                fontSize: "16px",
                
              fontFamily:"Kumbh Sans"
              }} >
                Forgot Password?
              </Typography>
              
              </Link>

              </Box>
          <Tooltip title = {!(formData.email && formData.password)? "Enter all the fields" : ""  } >
              <span>
                
          <Button
            fullWidth
            variant="contained"
            type='submit'
            onClick={handleSubmit}
            disabled = {!(formData.email && formData.password)}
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
            Sign In
          </Button>
              </span>
          </Tooltip>
          <Divider sx={{ my: 4 }}>
            or continue with
          </Divider>
          <Box
            sx={{
              display: "flex",
              gap: 2,
            }}
          >
            <Button
              fullWidth
              variant="outlined"
              startIcon={<GoogleIcon />}
              onClick={() => login()}
            >
              Google
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<FacebookIcon />}
            >
              Facebook
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<AppleIcon />}
            >
              Apple
            </Button>
            
          </Box>
          <Typography
            align="center"
            sx={{
              mt: 4,
              color: "text.secondary",
            }}
          >
            New here?{" "}
            <Link to="/sign-up" style={{
              textDecoration:"none"
            }}>
            
            <span
              style={{
                color: "#1976d2",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Create an account
            </span>
            
            </Link>
          </Typography>
          
          </Box>

        </Grid>
      </Grid>
    </LoginWrapper>
  )
}

export default Login

const LoginWrapper = styled(Box)`
  
`



