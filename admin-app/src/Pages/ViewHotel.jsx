import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Rating,
  Avatar,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  styled,
  Button,
  TextField,
} from "@mui/material";

import { useParams } from "react-router-dom";
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import IconButton from '@mui/material/IconButton';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HotelEditor from "../component/Editors/HotelEditor/HotelEditor";
import { getHotelByID, updateHotel } from "../apis/hotelApis";
import { useSnackbar } from "../component/Alearts/SnackbarContext";

export default function ViewHotel() {
    const {showSnackbar} = useSnackbar()
  const { id } = useParams();
    const [selectedHotel, setSelectedHotel] = useState(null)
  const fetchHotel_by_id = async () => {
    try {
        const res = await getHotelByID(id);
        console.log(res)

        setSelectedHotel(res.data.hotel)
        console.log(selectedHotel);
    } catch (error) {
        console.log(error)
    }
  }
  useEffect(() => {
    fetchHotel_by_id()
  }, [id]);

console.log(selectedHotel?.rating);
console.log(typeof selectedHotel?.rating);

  // dummy data

  //edit section
  const [open, setOpen] = useState(false)
  
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  
  /* Edit hotel section */
  const [editOpen, setEditOpen] = useState(false)
  const editHotelData = async (formData) => {
    try {
        
        await updateHotel(selectedHotel._id, formData)
        
        fetchHotel_by_id();
        setEditOpen(false);
        showSnackbar("Hotel edited successfully")

    } catch (error) {
        console.log(error)
    }
  }

  return (
    <ViewHotelWrapper>
        <Box className="hotel-details-page">

            
                    <Box className="header-setion">
                       <Typography className="hotel-title">
                        {selectedHotel?.name}
                    </Typography>
                    <Button onClick={() => setEditOpen(true)} variant="outlined" sx={{
                        backgroundColor: "#FFFBEB",
                        borderColor: "#D97706",
                        color: "#D97706",
                        fontWeight: 600,
                        "&:hover": {
                          backgroundColor: "#FEF3C7",
                          borderColor: "#B45309",
                      }}}>
                    Edit
                </Button> 
                    </Box>
            
            {/* Images */}
            <Box className = 'slider-wrapper'>
                    <IconButton className="custom-prev" ref={prevRef}>
                        <ChevronLeftIcon className="arrow-icon" />
                    </IconButton>

                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        slidesPerView={4}
                        spaceBetween={20}
                    
                        navigation={{
                            prevEl:prevRef.current,
                            nextEl:nextRef.current,
                        }}

                        loop={selectedHotel?.images?.length > 4}
                        // autoplay={{
                        //     delay: 3000,
                        //     disableOnInteraction: false,
                        // }}
                    >
                        {selectedHotel?.images.map((image, index) => (
                            <SwiperSlide key={index}>
                                <img
                                    src={`http://localhost:5000${image}`}
                                    alt=""
                                    className="hotel-image"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                        <IconButton className="custom-next" ref={nextRef}>
                            <ChevronRightIcon className="arrow-icon" />
                        </IconButton>

            </Box>

            {/* Details */}
            <Box className="details-section">

                <Typography className="section-heading">
                Hotel Information
                </Typography>
                
                <Typography className="details">
                <strong>City:</strong>{" "}
                {selectedHotel?.location?.city}
                </Typography>

                <Typography className="details">
                <strong>Address: </strong>{" "}
                { selectedHotel?.location?.address}
                </Typography>

                

                <Typography className="details">
                <strong>Description:</strong>{" "}
                {selectedHotel?.description}
                </Typography>

                <Typography className="details">
                <strong>Price:</strong> ₹
                {selectedHotel?.newPrice}
                </Typography>

                <Typography className="details">
                <strong>Offer:</strong>{" "}
                {selectedHotel?.offer}% OFF
                </Typography>

                <Box className="rating-container">
                <Rating
                    value={selectedHotel?.rating || 0}
                    precision={0.5}
                    readOnly
                />
                {
                    
                }
                <Typography>
                    ({selectedHotel?.reviews} Reviews)
                </Typography>
                </Box>

                <Box className="amenities-container">
                {selectedHotel?.amenities.map((item) => (
                    <Chip
                    key={item}
                    label={item}
                    />
                ))}
                </Box>
            </Box>

            <Divider className="divider" />

            {/* Statistics */}
            <Box className="stats-container">
                <Box className="stat-card">
                <Typography className="stat-number">
                    128
                </Typography>
                <Typography className="stat-name">Total Reviews</Typography>
                </Box>

                <Box className="stat-card">
                <Typography className="stat-number">
                    320
                </Typography>
                <Typography className="stat-name">Total Bookings</Typography>
                </Box>

                <Box className="stat-card">
                <Typography className="stat-number">
                    ₹18,50,000
                </Typography>
                <Typography className="stat-name">Total Revenue</Typography>
                </Box>
            </Box>

            <Divider className="divider" />

            {/* Recent Bookings */}
            <Typography className="section-heading">
                Recent Bookings
            </Typography>

            <Table>
                <TableHead>
                <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>Check In</TableCell>
                    <TableCell>Check Out</TableCell>
                    <TableCell>Guests</TableCell>
                    <TableCell>Amount Paid</TableCell>
                </TableRow>
                </TableHead>

                <TableBody>
                <TableRow>
                    <TableCell>Arnab Das</TableCell>
                    <TableCell>12 Jul 2026</TableCell>
                    <TableCell>15 Jul 2026</TableCell>
                    <TableCell>2</TableCell>
                    <TableCell>₹12,800</TableCell>
                </TableRow>

                <TableRow>
                    <TableCell>Rahul Sharma</TableCell>
                    <TableCell>18 Jul 2026</TableCell>
                    <TableCell>21 Jul 2026</TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>₹19,200</TableCell>
                </TableRow>
                </TableBody>
            </Table>
                
                <HotelEditor open={editOpen} setOpen={setEditOpen} hotelData={selectedHotel} handleUpdate={editHotelData}/>
            </Box>
            
    </ViewHotelWrapper>
  );
}
const ViewHotelWrapper = styled(Box)`
.header-setion{
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.hotel-details-page {
  padding: 30px;
}

// image slider css
.slider-wrapper {
    position: relative;
}

.custom-prev,
.custom-next {
    position: absolute !important;
    top: 50%;
    transform: translateY(-50%);
    width: 52px !important;
    height: 52px !important;
    background: white !important;
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    z-index: 10;
    transition: all 0.3s ease !important;
}

.custom-prev {
    left: -25px;
}

.custom-next {
    right: -25px;
}

.custom-prev:hover,
.custom-next:hover {
    transform: translateY(-50%) scale(1.1);
}

.arrow-icon {
    font-size: 30px !important;
}

.hotel-title {
  font-size: 34px !important;
  font-weight: 700 !important;
  margin-bottom: 25px !important;
    font-family: "Cormorant Garamond", serif;
}

.hotel-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 12px;
}

.details-section {
  margin-top: 30px;
}

.section-heading {
  font-size: 24px !important;
  font-weight: 700 !important;
  margin-bottom: 20px !important;
    font-family: "Cormorant Garamond", serif;
    border-bottom: 1px dashed grey
}

.rating-container {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 15px;
    font-family: "Cormorant Garamond", serif;
}

.amenities-container {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.divider {
  margin: 30px 0 !important;
}

.stats-container {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
}

.stat-card {
  padding: 20px;
  min-width: 180px;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
    font-family: "Cormorant Garamond", serif;
}

.stat-number {
  font-size: 28px !important;
  font-weight: 700 !important;
  
    font-family: "Kumbh Sans", sans-serif;
    color: blue;
  
}
.details{
    font-family: "Kumbh Sans", sans-serif;
        font-style: normal;
        font-weight: 400;
        font-size: 15px;
        line-height: 22px;
        margin-top: 0;
        
        margin-bottom: 10px;
        color: #565555;
}
.stat-name{
    font-family: "Kumbh Sans", sans-serif;
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 22px;
        color: #565555;
}
`