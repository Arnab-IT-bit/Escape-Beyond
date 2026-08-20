import { Box, Grid, IconButton, styled } from '@mui/material'
import React, { useEffect, useState } from 'react'

import SmallCards from '../component/SmallCards';
import destCard from '../assetsAdm/DestCard1.png'
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import StarBorderPurple500OutlinedIcon from "@mui/icons-material/StarBorderPurple500Outlined";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area
  
} from "recharts";
import Dropdown from '../component/Dropdown';

import { Link } from 'react-router-dom';
import { getDashboard } from '../apis/dasboard';


export default function Dashboard() {
   console.log(localStorage.getItem("adminToken"))

   const [dashboard, setDashboard] = useState(null)

   const fetchDetails = async () => {
    try {
      const response = await getDashboard();
      setDashboard(response)
    } catch (error) {
      console.log(error)
    }
   }
   useEffect(() => {
  fetchDetails();
}, []);

const cards = [
  {
    icon: <PeopleAltOutlinedIcon />,
    heading: "Total Users",
    number: dashboard?.users ?? 0,
    growth: "Registered Users",
    bgColor: "#EEF2FF",
    iconColor: "#2563EB",
  },
  {
    icon: <HotelOutlinedIcon />,
    heading: "Hotels",
    number: dashboard?.hotels ?? 0,
    growth: "Listed Hotels",
    bgColor: "#ECFDF3",
    iconColor: "#16A34A",
  },
  {
    icon: <CalendarMonthOutlinedIcon />,
    heading: "Bookings",
    number: dashboard?.bookings ?? 0,
    growth: "Total Bookings",
    bgColor: "#FEF3E8",
    iconColor: "#F59E0B",
  },
  {
    icon: <StarBorderPurple500OutlinedIcon />,
    heading: "Reviews",
    number: dashboard?.reviews ?? 0,
    growth: "Customer Reviews",
    bgColor: "#F3E8FF",
    iconColor: "#9333EA",
  },
  {
    icon: <CurrencyRupeeOutlinedIcon />,
    heading: "Revenue",
    number: `₹${new Intl.NumberFormat("en-IN").format(dashboard?.revenue ?? 0)}`,
    growth: "Total Revenue",
    bgColor: "#FEECEC",
    iconColor: "#EF4444",
  },
  {
    icon: <PlaceOutlinedIcon />,
    heading: "Destinations",
    number: dashboard?.destinations ?? 0,
    growth: "Available Destinations",
    bgColor: "#EFF6FF",
    iconColor: "#0284C7",
  },
  {
    icon: <ArticleOutlinedIcon />,
    heading: "Blogs",
    number: dashboard?.blogs ?? 0,
    growth: "Published Blogs",
    bgColor: "#FDF4FF",
    iconColor: "#C026D3",
  },
];

  return (
    <DasboardWrapper>
        <UserCardWrapper>
            <Grid container spacing={2}>
                  {cards.map((item) => (
                      <Grid
                          key={item.heading}
                          size={{ md: 2.36 }}
                      >
                          <SmallCards
                              header={item.heading}
                              icon={item.icon}
                              bgColor={item.bgColor}
                              number={item.number}
                              growth={item.growth}
                              iconColor={item.iconColor}
                          />
                      </Grid>
                  ))}
              </Grid>
        </UserCardWrapper>
       
        
    </DasboardWrapper>
  )
}
const DasboardWrapper = styled(Box)`
    
`
const UserCardWrapper = styled(Box)`
    
`
