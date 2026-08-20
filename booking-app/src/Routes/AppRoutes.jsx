import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home";
import MainLayout from "../Layout/MainLayout";
import DestinationListing from "../Pages/DestinationListing";

import BookAConsultation from "../Pages/BookAConsultation";
import CompanyInfo from "../Pages/CompanyInfo";
import AboutMe from "../Pages/AboutMe";
import TravelBlog from "../Pages/TravelBlog";
import SignUp from "../Pages/SignUp";
import Login from "../Pages/Login";
import ForgotPassword from "../Pages/ForgotPassword";
import OTP from "../Pages/OTP";
import ResetPassword from "../Pages/ResetPassword";

import HotelList from "../Pages/HotelList";
import ViewHotel from "../Pages/ViewHotel";
import Profile from "../Pages/Profile";
import MyBookings from "../Pages/MyBookings";
import BookingDetails from "../Pages/BookingDetails";

const routes = createBrowserRouter([
    // For the home page
    {
        path: "/",
        element: <Home/>
    },
    {
        path:"/sign-up",
        element:<SignUp/>
        
    },
    {
        path:"/login",
        element:<Login/>      
    },
    {
        path:"/forgot-password",
        element:<ForgotPassword/>
    },
    {
        path:"/otp-generate",
        element:<OTP/>
    },
    {
        path:"/reset-password",
        element:<ResetPassword/>
    },
    // other pages with layout
    
    {
        path : "/",
        element: <MainLayout/>,
        children : [
            {
                path: "destination_listing",
                element: <DestinationListing/>
            },
            
            {
                path:"bookConsultation",
                element:<BookAConsultation/>
            },
            {
                path:"company-info",
                element:<CompanyInfo/>
            },
            {
                path:"about-me",
                element:<AboutMe/>
            },
            {
                path:"traveling-blog",
                element:<TravelBlog/>
            },
            {
                path:"view-hotel/:id",
                element:<ViewHotel/>
            },
            {
                path : "hotel-list",
                element: <HotelList/>

            },
            {
                path: "profile",
                element: <Profile/>
            },
            {
                path: "my-bookings",
                element: <MyBookings/>
            },
            {
                path:"booking/:id",
                element: <BookingDetails/>
            }

            
        ]
    }
])
export default routes