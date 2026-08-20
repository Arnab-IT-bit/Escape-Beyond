import { Avatar, Badge, Box, IconButton, InputAdornment, styled, TextField, Typography ,Menu,  MenuItem,  ListItemIcon, } from '@mui/material'
import React, { useState } from 'react'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import adminImg from '../assetsAdm/Admin.png'
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from 'react-router-dom';

function Navbar() {

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl)
  const handleMenuOpen = (e) => {
    setAnchorEl(e.currentTarget)
  }  
  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  // log out function

  const navigate = useNavigate();
  const handleLogout = () =>{
    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminUser")
    navigate("/login")
  }

  const admin = JSON.parse(localStorage.getItem("adminUser"))

  return (
    <NavbarWrapper>

        <Box className = 'left-section' >
            <h1>DashBoard</h1>
            <p>Welcome back, Admin! Here's what's happening with your website today</p>
        </Box>
        <Box className = 'right-section'>
            <Box className = 'leftCal'>
                
           <IconButton sx={{marginLeft:"6px", marginRight:"10px"}}>
            <Badge badgeContent={5} color="error"  >
              <NotificationsNoneOutlinedIcon/>
            </Badge>
            
          </IconButton>
          <Box className = 'admin' onClick={handleMenuOpen}  sx={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              marginLeft:"20px"
          }}>
            <Avatar  sx = {{
                width:"40px",
                height:"40px",
                marginRight:"20px",

            }}>
              { admin?.userName?.charAt(0).toUpperCase()}
            </Avatar>  
            <p> {admin?.userName} </p>
            <KeyboardArrowDownIcon/>

           
          </Box>
          <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              PaperProps={{
                  elevation: 4,
                  sx: {
                      borderRadius: 2,
                      mt: 1,
                      minWidth: 180,
                  },
              }}
          >

              <MenuItem
                  onClick={() => {

                      handleMenuClose();
                      handleLogout();

                  }}
              >

                  <ListItemIcon>
                      <LogoutIcon
                          fontSize="small"
                          color="error"
                      />
                  </ListItemIcon>

                  Logout

              </MenuItem>

          </Menu>
            </Box>
            

        </Box>


    </NavbarWrapper>
  )
}

export default Navbar
const NavbarWrapper = styled(Box)`
display: flex;
align-items: flex-start;
justify-content: space-between;
padding: 15px 20px 20px 15px;
position: sticky;
top: 0;
background-color: #f9fafb;
    .left-section{
        h1{
        font-family:"Cormorant Garamond", serif ;
        font-weight: 500px;
        font-size: 30px;
        margin-bottom: 10px;
        }
        p{
            font-family:"Kumbh Sans", serif ;
            color: #565555;
            font-weight: 14px;
        }
    }
    .right-section{

    }
    .admin{
        display: flex;
        align-items: center;
        padding: 10px;
        border: 1px solid #01AEF0;
        border-radius: 10px;
        p{
          margin-right: 10px;
        }

    }
    .leftCal{
        display: flex;
        align-items: center;
    }
    .cal{
        display: flex;
        align-items: center;
        gap: 1;
        background-color: #fff;
        border: 1px solid #e5e7eb;
        padding:10px;
        width: fit-content;
        border-radius: 10px;
    }

`