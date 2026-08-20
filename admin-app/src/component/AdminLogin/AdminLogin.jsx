import { useEffect, useState } from "react";
import { adminLogin } from "../../apis/authApis";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Paper,
    TextField,
    Typography,
} from "@mui/material";


export default function AdminLogin() {
    const navigate = useNavigate()
    const [adminData, setAdminData] = useState({
        email: "",
        password: ""
    })
    const handleChange = (e) => {
        setAdminData({
            ...adminData,
            [e.target.name] : e.target.value,
        })
    }
    const handleLogin = async() => {
        try {
            const response = await adminLogin(adminData);
             
            localStorage.setItem("adminToken", response.token);
            localStorage.setItem("adminUser", JSON.stringify(response.user))
            localStorage.setItem( "permissions", JSON.stringify(response.permissions));
            
            navigate("/admin")
            
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        const token = localStorage.getItem("adminToken");
        const user = JSON.parse(localStorage.getItem("adminUser"));

        if (token && (user?.role === "Admin" || user?.role === "Super admin" || user?.role === "Manager")) {
            navigate("/admin");
        }
    }, [navigate]);
    return(
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100vh"
        >

            <Paper
                sx={{
                    p: 4,
                    width: 400,
                }}
            >

                <Typography
                    variant="h5"
                    mb={3}
                >
                    Admin Login
                </Typography>

                <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={adminData.email}
                    onChange={handleChange}
                    sx={{ mb: 2 }}
                />

                <TextField
                    fullWidth
                    type="password"
                    label="Password"
                    name="password"
                    value={adminData.password}
                    onChange={handleChange}
                    sx={{ mb: 3 }}
                />

                <Button
                    fullWidth
                    variant="contained"
                    onClick={handleLogin}
                >
                    Login
                </Button>

            </Paper>

        </Box>

    )
}