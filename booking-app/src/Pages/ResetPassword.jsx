import { Box, Button, Grid, IconButton, InputAdornment, styled, TextField, Tooltip, Typography } from '@mui/material'
import React, { useEffect, useRef, useState } from 'react'
import loginImg from '../assets/loginImage.png'
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSnackbar } from '../Components/Alerts/SnackbarContext';


const API_URL = process.env.REACT_APP_API_URL;
export default function ResetPassword() {

    const {showSnackbar} = useSnackbar()

    const navigate = useNavigate();
    // protect reset password page
    useEffect(() => {
        const isVarified = localStorage.getItem("Otp Varified")
        if(!isVarified) {
            navigate("/forgot-password")
        }

    },[navigate])
    const [formdata, setFormdata] = useState({

        password: "",
        confirmPassword:"",

    })
    const handleChange = (e) => {
        
    
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = async(e) => {
        e.preventDefault();
        if (formdata.password !== formdata.confirmPassword) {
        showSnackbar("Passwords do not match", "error");
        return;
    }
        try {
            const email = localStorage.getItem("resetEmail");
            const response = await axios.post(`${API_URL}/api/v1/auth/reset-password`,{
                email,
                password: formdata.password,
                confirmPassword: formdata.confirmPassword
            })

            
            console.log(response.data)
            showSnackbar("password reset successfull")
            localStorage.removeItem("resetEmail")
            localStorage.removeItem("Otp Varified")
            navigate("/login")

        } catch (error) {
            console.log(error)
            showSnackbar(
                error.response?.data?.message || 
                "something went wrong", "error"
            );
        }
    }

    const [showPassword, setShowPassword] = useState("");
    const [showConfirmPassword, setshowConfirmPassword] = useState("");
    const passRef = useRef(null)
    useEffect(()=>{
        if(passRef.current){
            passRef.current.focus()
        }
    },passRef)
  return (
    <ResetPasswordWrapper>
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
        <Grid size={{xs:12, md:6}} sx={{
            display:"flex",
            alignItems:"center",
            justifyContent:"center"
        }} >
             <Box  sx={{
    width: "100%",
    maxWidth: "450px",
    px: 2,
  }}>
                <Typography
               variant="h3"
            fontWeight="700"
            
            gutterBottom
            sx={{
              color:"#0D47A1",
              fontFamily:'"Cormorant Garamond", serif'
            }}
            >
              Reset Your Password
            </Typography>
                <TextField
                
                fullWidth
                label = 'Password'
                name='password'
                value={formdata.password}
                onChange={handleChange}
                margin='normal'
                inputRef={passRef}
                type={showPassword ? 'text':'password'}
                slotProps={{
                    input:{
                        endAdornment: (
                            <InputAdornment position='end'>
                            
                                <IconButton
                                    edge="end"
                                    onClick={()=> setShowPassword(!showPassword)}
                                >
                                    {
                                        showPassword ? (
                                            <VisibilityIcon/>
                                        ):(
                                            <VisibilityOffIcon/>
                                        )
                                    }
                                </IconButton>
                            
                            </InputAdornment>
                        )
                    }
                }}
                
                />
                <TextField
                
                fullWidth
                label = 'Confirm Password'
                margin='normal'
                name='confirmPassword'
                value={formdata.confirmPassword}
                onChange={handleChange}
                type={showConfirmPassword ? 'text':'password'}
                slotProps={{
                    input:{
                        endAdornment: (
                            <InputAdornment position='end'>
                            
                                <IconButton
                                    edge="end"
                                    onClick={()=> setshowConfirmPassword(!showConfirmPassword)}
                                >
                                    {
                                        showConfirmPassword ? (
                                            <VisibilityIcon/>
                                        ):(
                                            <VisibilityOffIcon/>
                                        )
                                    }
                                </IconButton>
                            
                            </InputAdornment>
                        )
                    }
                }}
                
                />
                
                
                <Tooltip title = {!(formdata.password && formdata.confirmPassword)?"Enter all the fiels" :  ""} >
                    <span>
                        <Button 
                fullWidth
                variant='contained'
                disabled = {!(formdata.password && formdata.confirmPassword)}
                onClick={handleSubmit}
                sx={{
                    mt:3,
                    py:1.5,
                    borderRadius: 2,
                    background: "linear-gradient(90deg, #1565C0, #42A5F5)",
                    textTransform:"none",
                    fontSize: '16px',
                    fontWeight:600,
                }}
                
                >
                    Reset Password
                </Button>
                    </span>
                </Tooltip>
                
                
             </Box>
        </Grid>
       </Grid> 
    </ResetPasswordWrapper>
  )
}
const ResetPasswordWrapper = styled(Box)`
    
`