import styled from '@emotion/styled'
import { Box, Button, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material'
import React from 'react'
import HomeIcon from '@mui/icons-material/Home';// home and dashboard
import TravelExploreIcon from '@mui/icons-material/TravelExplore';// destination
import CompostIcon from '@mui/icons-material/Compost';// blogs
import CollectionsIcon from '@mui/icons-material/Collections';// gallery
import CrueltyFreeIcon from '@mui/icons-material/CrueltyFree';// testimonals
import PeopleIcon from '@mui/icons-material/People';// users
import ContactSupportIcon from '@mui/icons-material/ContactSupport';// contact message
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';// business part
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';// booking
import SummarizeIcon from '@mui/icons-material/Summarize';// reports
import SettingsIcon from '@mui/icons-material/Settings'; // setting
import AirplanemodeActiveOutlinedIcon from '@mui/icons-material/AirplanemodeActiveOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import { Link, NavLink } from 'react-router-dom';
import { blue } from '@mui/material/colors';
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import resort from "../assetsAdm/resortCard2.png"
import SecurityIcon from "@mui/icons-material/Security";
import LockPersonIcon from "@mui/icons-material/LockPerson";
import { hasPermission } from "../utils/hasPermission";



function Sidebar() {
  const sidebarSections = [
  {
    section: "MAIN",
    items: [
      {
        title: "Dashboard",
        link: "/admin",
        icon: <HomeIcon />,
        permission: "dashboard.view"
      }
    ]
  },

  {
    section: "CONTENT",
    items: [
      {
        title: "Home Page",
        link: "/admin/home",
        icon: <HomeIcon />,
        permission: "homepage.hero.update"
      },

      {
        title: "Blogs",
        link: "/admin/blogs",
        icon: <CompostIcon />,
        permission: "blog.create"
      },

      {
        title: "Destination Cards",
        link: "/admin/destination-cards",
        icon: <SummarizeIcon />,
        permission: "destination.create"
      }
    ]
  },

  {
    section: "USERS",
    items: [
      {
        title: "Users",
        link: "/admin/users",
        icon: <PeopleIcon />,
        permission: "users.view"
      },

      {
        title: "Roles Management",
        link: "/admin/roles",
        icon: <SecurityIcon />,
        permission: "role.update"
      },

      {
        title: "Permission Management",
        link: "/admin/permissions",
        icon: <LockPersonIcon />,
        permission: "permission.view"
      }
    ]
  },

  {
    section: "FEEDBACK",
    items: [
      {
        title: "Reviews",
        link: "/admin/reviews",
        icon: <ContactSupportIcon />,
        permission: "review.admin.view"
      }
    ]
  },

  {
    section: "BUSINESS",
    items: [
      {
        title: "Hotels",
        link: "/admin/hotels",
        icon: <BusinessCenterIcon />,
        permission: "hotel.view"
      },

      {
        title: "Bookings",
        link: "/admin/bookings",
        icon: <LocalLibraryIcon />,
        permission: "booking.admin.view"
      }
    ]
  }
];
  return (
    <SidebarWrapper >
      <Drawer variant="permanent"  sx={{
    width: "250px",
        flexShrink: 0,

         "& .MuiDrawer-paper": {
      width: 250,
      boxSizing: "border-box",
      backgroundColor: "#0F2F3C",
      color: "#fff",
      
      display: "flex",
      flexDirection: "column",

      height: "100vh",
      overflowY: "auto",
      overflowX: "hidden",

      scrollbarWidth: "thin",
      padding: "10px 10px",
      

      "&::-webkit-scrollbar": {
        width: "6px",
      },

      "&::-webkit-scrollbar-thumb": {
        background: "#3b5361",
        borderRadius: "10px",
      },
    },

    "& .MuiListItemIcon-root": {
      color: "#fff",
    },
    
  }} >

        {
  sidebarSections
    .filter((section) =>
      section.items.some((innerItem) =>
        hasPermission(innerItem.permission)
      )
    )
    .map((item) => (

      <Box key={item.section}>

        <p className="subHeading">
          {item.section}
        </p>

        {
          item.items
            .filter((innerItem) =>
              hasPermission(innerItem.permission)
            )
            .map((innerItem) => (

              <List key={innerItem.title} sx={{ padding: 0 }}>

                <ListItem sx={{ padding: 0 }}>

                  <ListItemButton
                    component={NavLink}
                    to={innerItem.link}
                    end={innerItem.link === "/admin"}
                    sx={{
                      padding: "9px",
                      marginTop: "8px",
                      borderRadius: "10px",

                      "&.active": {
                        backgroundColor: "#1976d2",
                        color: "#fff",
                      },

                      "&.active .MuiListItemIcon-root": {
                        color: "#fff",
                      },
                    }}
                  >

                    <ListItemIcon>
                      {innerItem.icon}
                    </ListItemIcon>

                    <ListItemText
                      primary={innerItem.title}
                      primaryTypographyProps={{
                        fontSize: "13px",
                      }}
                    />

                  </ListItemButton>

                </ListItem>

              </List>

            ))
        }

      </Box>

    ))
}

        
        
      </Drawer>
    </SidebarWrapper>
  )
}

export default Sidebar
const SidebarWrapper = styled(Box) `
background-color: #0F2F3C;
    .subHeading{
      font-size: 10px;
      color: #ffffff;
      font-family: "Kumbh Sans", serif;
      padding-top: 10px;
      padding-bottom: 10px;
    }
`
const CardWrapper = styled(Box)`
  max-width: 230px;
  margin: 15px 0 ;
`
const ImageWrapper = styled(Box)`
max-width: 250px;
border-radius: 10px;
  `
const ParaWrapper = styled(Box)`
  p{
    color: #ffffff;
    font-family: "Kumbh Sans", serif;
    font-size: 15px;
    padding-top: 10px;
  }
`
const ButtonWrapper = styled(Box)`

  

`
const LowerCardWrapper = styled(Box)`
  padding: 10px;
    background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);

  border: 1px solid rgba(255, 255, 255, 0.2);

  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);

  border-radius: 0 0 10px 10px;
  margin-bottom: 30px;

`