import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Paper,
  styled,
  TextField,
  Typography,
} from "@mui/material";



import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import GoogleIcon from "@mui/icons-material/Google";

import bgImage from "../assets/signUp.jpg";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useSnackbar } from "../Components/Alerts/SnackbarContext";

const API_URL = process.env.REACT_APP_API_URL;
export default function SignUp() {

  const {showSnackbar} = useSnackbar()
const navigate = useNavigate()
const location = useLocation()
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)

  const handleChange = (e) => {
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value
      }))
  }

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!agreeTerms) {
    showSnackbar("Please accept the Terms & Conditions", "erro");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    showSnackbar("Passwords do not match", "error");
    return;
  }

  try {
    const response = await axios.post(
      "${API_URL}/api/v1/auth/sign-up",
      formData
    );
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    console.log(response.data);
    setFormData({
    userName: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  navigate(from, {replace: true})

    showSnackbar("Signup successful");

  } catch (error) {
    console.log(error);

    showSnackbar(
      error.response?.data?.message ||
      "Something went wrong", "error"
    );
  }
};
const from = location.state?.from?.pathname || "/" /* it store the page route from where user has come to the login page */
  return (
    <SignUpWrapper>

      {/* LEFT SECTION */}

      <LeftSection>

        <Box className="overlay" />

        <img src={bgImage} alt="Travel" />

        <Box className="content">

          <Typography variant="h3"     
          sx={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: "4rem",
                  fontWeight: 700,
                  color: "#fff",
              }}
          >
            Escape Beyond
          </Typography>

          <Typography className="tagline">

            Adventure begins where your comfort zone ends.

          </Typography>

          <Box className="features">

            <Typography>✓ Explore 1000+ Destinations</Typography>

            <Typography>✓ Best Price Guarantee</Typography>

            <Typography>✓ Secure Booking Experience</Typography>

          </Box>

        </Box>

      </LeftSection>

      {/* RIGHT SECTION */}

      <RightSection>

        <FormCard component = "form" onSubmit={handleSubmit}>

          <Typography variant="h4"     sx={{
        fontFamily: '"Cormorant Garamond", serif',
        fontSize: "2.5rem",
        fontWeight: 700,
    }}>
            Create Account
          </Typography>

          

          <TextField
            fullWidth
            label="Username" 
            margin="normal"
            required
            name="userName"
            value={formData.userName}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Email"
            required
            margin="normal"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Password"
            required
            margin="normal"
            type={showPassword? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
             slotProps={{
  input: {
    endAdornment: (
      <InputAdornment position="end">
        <IconButton onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
        </IconButton>
      </InputAdornment>
    ),
  },
}}
          />

          <TextField
            fullWidth
            label="Confirm Password"
            required
            margin="normal"
            type= {showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            slotProps={{
  input: {
    endAdornment: (
      <InputAdornment position="end">
        <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
          {showConfirmPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
        </IconButton>
      </InputAdornment>
    ),
  },
}}
          />

          <FormControlLabel
            control={<Checkbox checked={agreeTerms}
            onChange={(e) =>
                setAgreeTerms(e.target.checked)
            }/>}
            label="I agree to the Terms & Conditions"
            sx={{
        fontFamily: '"Kumbh Sans", sans-serif',
        color: "#64748B",
        fontSize: "16px",
        marginTop:"10px"
        }}
          />

          <Button
            fullWidth
            type="submit"
            size="large"
            disabled={!agreeTerms}
            sx={{
              mt:2,
              py:1.2,
              borderRadius:"12px",
              background:"#0EA5E9",
              textTransform:"none",
              fontWeight:600,
              fontSize:16
            }}
            variant="contained"
          >
            Create Account
          </Button>

          <Divider sx={{ my:3 }}>
            OR
          </Divider>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon /> }
            sx={{
              py:1.5,
              borderRadius:"12px",
              textTransform:"none"
            }}
          >
            Continue with Google
            
          </Button>

          <Typography
            align="center"
            sx={{
        fontFamily: '"Kumbh Sans", sans-serif',
        color: "#64748B",
        fontSize: "16px",
        marginTop:"10px"
        }}
          >
            Already have an account?
            <span
              style={{
                color:"#0EA5E9",
                cursor:"pointer",
                marginLeft:5
              }}
            >
              Sign In
            </span>
          </Typography>

        </FormCard>

      </RightSection>

    </SignUpWrapper>
  );
}


const SignUpWrapper = styled(Box)({

    display: "flex",
    height: "100vh",
    overflow: "hidden",
    background: "#f4f8fb",
});

export const LeftSection = styled(Box)({

    flex: 1,
    position: "relative",
    overflow: "hidden",

    img:{

        width:"100%",
        height:"100%",
        objectFit:"cover",

        borderTopRightRadius:"180px",
        borderBottomRightRadius:"180px",

    },

    ".overlay":{

        position:"absolute",
        inset:0,

        background:"rgba(0,0,0,.35)",

        borderTopRightRadius:"180px",
        borderBottomRightRadius:"180px",

    },

    ".content":{

        position:"absolute",
        left:"70px",
        bottom:"80px",

        color:"#fff",

        zIndex:2,

        maxWidth:420,

    },

    ".tagline":{

        marginTop:"20px",

        fontSize:"20px",

        lineHeight:1.6,

    },

    ".features":{

        marginTop:"50px",

        display:"flex",

        flexDirection:"column",

        gap:"16px",

        fontSize:"18px",

    },

});

export const RightSection = styled(Box)({

    flex:1,

    display:"flex",

    alignItems:"center",

    justifyContent:"center",

    padding:"60px",

});

export const FormCard = styled(Paper)({

    width:"100%",

    maxWidth:"500px",

    padding:"35px",

    borderRadius:"24px",

    boxShadow:"0 25px 60px rgba(0,0,0,.08)",

});