import { Box, Grid, styled } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

import calender from '../../assets/calender.png'
import facebook from '../../assets/facebook.png'
import insta from '../../assets/insta.png'
import location from '../../assets/location.png'
import phone from '../../assets/phone.png'
import email from '../../assets/email.png'
import img2 from '../../assets/image2.png'
import img3 from '../../assets/image3.png'
import img4 from '../../assets/image4.png'
import img5 from '../../assets/image5.png'
import { ContainerWrapper } from '../../Common/ContainerWrapper'
function Footer() {

    const links = [
        {
            label: "Home",
            path:"/"
        },
        {
            label: "Company Info",
            path:"/company-info"
        },
        {
            label: "About Me",
            path:"/about-me"
        },
        {
            label: "Blog",
            path:"/traveling-blog"
        },
        {
            label: "Contact",
            path:"/"
        }
    ]

    const recent_post = [
        {
            date: "15 Feb, 2023",
            text : "Lorem Ipsum is dummy Text"
        },
        {
            date: "15 Feb, 2023",
            text : "Lorem Ipsum is dummy Text"
        }
    ]

    return (

        <FooterWrapper>
            <BannerWrapper>
                <ContainerWrapper>
                    <Grid container spacing={5} alignItems = "center">
                    <Grid item xs = {12} md = {3} >
                        <p>AN INDEPENDENT AFFILIATED </p>
                    </Grid>
                    <Grid item xs = {6} md = {2} ><img src={img2} alt="" /></Grid>
                    <Grid item xs = {6} md = {2} ><img src={img3} alt="" /></Grid>
                    <Grid item xs = {6} md = {2} ><img src={img4} alt="" /></Grid>
                    <Grid item xs = {6} md = {3}  ><img src={img5} alt="" style={{maxWidth:"148px"}} /></Grid>
                </Grid>
                </ContainerWrapper>
            </BannerWrapper>
            <LowerFooterWrapper>

            <ContainerWrapper>
                <Grid container spacing={11} alignItems="flex-start">

                {/* Greetings Section */}
                <Grid item xs={12} md={4}>

                    <GreetingsWrapper>

                        <h2>Hey There!</h2>

                        <p>
                            Welcome to Escape Beyond Travel,
                            where unforgettable journeys meet
                            personalized luxury.
                        </p>

                        <SocialMediaWrapper>

                            <Link to="/facebook-page">
                                <img src={facebook} alt="" />
                            </Link>

                            <Link to="/instagram">
                                <img src={insta} alt="" />
                            </Link>

                        </SocialMediaWrapper>

                    </GreetingsWrapper>

                </Grid>

                {/* Quick Links */}
                <Grid item xs={12}  md={2}>

                    <QuickLinkWrapper>

                        <h2>Quick Links</h2>

                        {
                            links.map((item, index) => (

                                <Link to={item.path} key={index}>
                                    <p>{item.label}</p>
                                </Link>

                            ))
                        }

                    </QuickLinkWrapper>

                </Grid>

                {/* Recent Posts */}
                <Grid item xs={12}  md={3}>

                    <RecentPostWrapper>

                        <h2>Recent Post</h2>

                        {
                            recent_post.map((item, index) => (

                                <ItemPostWrapper key={index}>

                                    <DateWrapper>

                                        <img src={calender} alt="" />

                                        <p>{item.date}</p>

                                    </DateWrapper>

                                    <p>{item.text}</p>

                                </ItemPostWrapper>

                            ))
                        }

                    </RecentPostWrapper>

                </Grid>

                {/* Contact Information */}
                <Grid item xs={12} md={3}>

                    <ContactInformationWrapper>

                        <h2>Contact Information</h2>

                        <p>
                            <img src={location} alt="" srcset="" />
                            Dummy Address, Fake Road.
                            Lorem ipsum 456/d. UK
                        </p>
                        <Link to="/email">
                                <img src={email} alt="" />
                                <p>
                                    jacquie@escapebeyondtravel.com
                                </p>
                        </Link>
                        
                        <Link to="/phone">
                                <img src={phone} alt="" />
                                <p>
                                    912-414-6441
                                </p>
                        </Link>

                       

                    </ContactInformationWrapper>

                </Grid>

            </Grid>
            </ContainerWrapper>

            </LowerFooterWrapper>
        </FooterWrapper>

        
    )
}

export default Footer 

const FooterWrapper = styled(Box)`
    
`
const BannerWrapper = styled(Box)`
    background-color: #08A1DC;
     padding: 52px 0;
     margin-bottom  : 62px;
     
     img {
        max-height: 50px;    
        width: auto;
        object-fit: contain;
    }

    p {
        /* An independent affiliated */


font-family: 'Kumbh Sans';
font-style: normal;
font-weight: 500;
font-size: 15px;
line-height: 19px;

color: #FFFFFF;


    }

`
const LowerFooterWrapper = styled(Box)`

   
`


const SocialMediaWrapper = styled(Box)`

    display: flex;
    align-items: center;
    margin-top: 32px;

    a{
        margin-right: 24px;
    }

`


const GreetingsWrapper = styled(Box)`
max-width: 280px;

    h2{
        font-family: "Cormorant Garamond", serif;
        font-weight: 700;
        font-size: 30px;
        line-height: 28px;
        color: #0F2F3C;
        margin-bottom: 25px;
    }

    p{
        font-family: "Kumbh Sans", sans-serif;
        font-weight: 400;
        font-size: 15px;
        line-height: 25px;
        color: #565555;
    }

`


const QuickLinkWrapper = styled(Box)`

    h2{
        font-family: "Cormorant Garamond", serif;
        font-weight: 700;
        font-size: 30px;
        line-height: 28px;
        color: #0F2F3C;
        margin-bottom: 25px;
    }

    a{
        text-decoration: none;
    }

    p{
        font-family: "Kumbh Sans", sans-serif;
        font-weight: 500;
        font-size: 15px;
        line-height: 25px;
        color: #565555;
        margin-bottom: 18px;
    }

`


const RecentPostWrapper = styled(Box)`

    h2{
        font-family: "Cormorant Garamond", serif;
        font-weight: 700;
        font-size: 30px;
        line-height: 28px;
        color: #0F2F3C;
        margin-bottom: 25px;
    }

`


const ItemPostWrapper = styled(Box)`

    
 margin-bottom: 38px;
    p{
        font-family: "Kumbh Sans", sans-serif;
        font-weight: 400;
        font-size: 15px;
        line-height: 25px;
        color: #565555;
        margin: 0;
    }

`


const DateWrapper = styled(Box)`

    display: flex;
    align-items: center;
    margin-bottom: 7px;

    img{
        margin-right: 10px;
    }

`


const ContactInformationWrapper = styled(Box)`
max-width: 255px;

    h2{
        font-family: "Cormorant Garamond", serif;
        font-weight: 700;
        font-size: 30px;
        line-height: 28px;
        color: #0F2F3C;
        margin-bottom: 25px;
    }

    p{
        font-family: "Kumbh Sans", sans-serif;
        font-weight: 400;
        font-size: 14px;
        line-height: 25px;
        color: #565555;
       margin: 0;
        
    }
    a{
       display: flex;
        text-decoration: none;
        margin-top: 18px;
        align-items: center;
    }
    img{
        margin-right: 10px;
        
    }

`