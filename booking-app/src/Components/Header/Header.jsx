import React, { useEffect, useState } from 'react'
import logo from '../../assets/logo.png'
import {Link, link, useNavigate} from "react-router-dom"
import  {Avatar, Box, Divider, ListItemIcon, Menu, MenuItem, Paper, styled } from "@mui/material"
import BlueButton from '../BlueButton/BlueButton'
import PersonIcon from "@mui/icons-material/Person";
import BookIcon from "@mui/icons-material/Book";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
const pages = [
    {
        page:"Home",
        path:"/"
    },
    {
        page:"Company Info",
        path:"/company-info"
    },
    {
        page:"About Me",
        path:"/about-me"
    },
    {
        page:"Traveling Blog",
        path:"/traveling-blog"
    }

]
function Header() {

    // read the user data from backend when user will logged in
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if(loggedInUser) {
            setUser(loggedInUser)
        }
    }, [])
    // logout functionality
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };
    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);
        const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };
  return (
    <HeaderWrapper>
        
        <LogoWrapper>
            <Link to = "/">
                <img src={logo} alt="" />
            </Link>
        </LogoWrapper>
        <NavOptionsWrapper>
            {
                pages.map((item) => (
                    <Link to = {item.path}>
                        <p>{item.page}</p>
                    </Link>
                ))
            }
        </NavOptionsWrapper>
        <ButtonWrapper>

            {
                !user ? (

                    <>
                        <BlueButton
                            text="Login"
                            link_to="/login"
                        />

                        <BlueButton
                            text="Sign Up"
                            link_to="/sign-up"
                        />
                    </>

                ) : (

                    <UserSection
                        onClick={handleMenuOpen}
                    >

                        <Avatar
                            sx={{
                                bgcolor: "#031d70",
                                width: 42,
                                height: 42
                            }}
                        >
                            {user.userName.charAt(0).toUpperCase()}
                        </Avatar>

                        <UserName>
                            {user.userName}
                        </UserName>

                        <KeyboardArrowDownIcon
                            sx={{ color: "white" }}
                        />

                    </UserSection>

                )
            }

        </ButtonWrapper>

        <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            slotProps={{
        paper: {
            component: StyledMenuPaper,
        },
    }}
        >

            <StyledMenuItem
                component={Link}
                to="/profile"
                onClick={handleMenuClose}
            >
                <ListItemIcon>
                    <PersonIcon fontSize="small" />
                </ListItemIcon>

                Profile
            </StyledMenuItem>

            <StyledMenuItem
                component={Link}
                to="/my-bookings"
                onClick={handleMenuClose}
            >
                <ListItemIcon>
                    <BookIcon fontSize="small" />
                </ListItemIcon>

                My Bookings
            </StyledMenuItem>

            <Divider />

            <LogoutMenuItem onClick={handleLogout}>
                <ListItemIcon>
                    <LogoutIcon fontSize="small"/>
                </ListItemIcon>

                    Logout
            </LogoutMenuItem>

        </Menu>

        
    </HeaderWrapper>
    
  )
}

export default Header 
const HeaderWrapper = styled(Box)`
    padding-top: 10px;
    display:flex;
    align-items: center;
    justify-content: space-between;
    
    
`
const NavOptionsWrapper = styled(Box)`
    display:flex;
    align-items: center;
    gap:60px;
    a{
        text-decoration: none;
        
    }
     p{
        font-size: 16px;
        color: #FFFFFF;
    }
    

`
const LogoWrapper = styled(Box)`
`
  
const ButtonWrapper = styled(Box)`
    display: flex;
    align-items: center;
    gap: 15px;

    a{
        text-decoration: none;
    }

    p{
        color: white;
        font-size: 15px;
        font-weight: 500;
        transition: .3s;
    }

    
`;
const BeforeLoginWrapper = styled(Box)`
    display: flex;
    
`
const UserMenu = styled(Box)`
    display: flex;
    align-items: center;
    gap: 20px;
`;


const UserSection = styled(Box)`
    display:flex;
    align-items:center;
    gap:10px;
    cursor:pointer;
`;

const UserName = styled("p")`
    color:white;
    font-size:15px;
    font-weight:600;
`
export const StyledMenuPaper = styled(Paper)`
    margin-top: 12px;
    min-width: 240px;
    border-radius: 16px;
    background: rgba(255,255,255,0.96);
    backdrop-filter: blur(10px);
    overflow: hidden;
    box-shadow: 0px 12px 35px rgba(0,0,0,0.15);
`;

export const StyledMenuItem = styled(MenuItem)`
    padding: 12px 18px;
    font-size: 15px;
    font-weight: 500;
    gap: 12px;
    transition: all .3s ease;

    &:hover{
        background:#E3F2FD;
        color:#1976D2;
    }

    .MuiListItemIcon-root{
        min-width:35px;
        color:#1976D2;
    }
`;

export const LogoutMenuItem = styled(MenuItem)`
    padding:12px 18px;
    font-size:15px;
    font-weight:500;
    gap:12px;
    color:#D32F2F;
    transition:all .3s ease;

    &:hover{
        background:#FFEBEE;
    }

    .MuiListItemIcon-root{
        min-width:35px;
        color:#D32F2F;
    }
`;