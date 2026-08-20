import { 
  styled,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Chip,
  Rating, Box} from '@mui/material'
import React from 'react'

import WifiIcon from "@mui/icons-material/Wifi";
import PoolIcon from "@mui/icons-material/Pool";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL;
export default function HotelCard({hotel}) {
  const navigate = useNavigate();
  return (
    <HotelCardWrapper>
        <Card className="offer-card">
            <div className="offer-card-image-wrapper">
                <CardMedia
                component="img"
                image={`${API_URL}${hotel.images?.[0]}`}
                alt={hotel.name}
                className="offer-card-image"
                />

                <Chip
                label={`${hotel.offer}% OFF`}
                color="success"
                className="offer-badge"
                />
            </div>

            <CardContent className="offer-card-content">
                <div className="offer-card-left">
                    <Typography variant="h5" className="hotel-name">
                        {hotel.name}
                    </Typography>

                    <div className="hotel-rating">
                        <Rating
                        value={hotel.rating}
                        precision={0.1}
                        readOnly
                        />
                        <Typography>{hotel.rating}</Typography>
                    </div>

                    <Typography className="hotel-location">
                        📍 {hotel.location.city}
                    </Typography>

                    <Typography className="hotel-description">
                        {hotel.description}
                    </Typography>

                    <div className="hotel-amenities">
                        <Chip icon={<WifiIcon />} label="Free Wifi" />
                        <Chip icon={<PoolIcon />} label="Pool" />
                        <Chip icon={<RestaurantIcon />} label="Restaurant" />
                        <Chip icon={<LocalParkingIcon />} label="Parking" />
                    </div>
                </div>

                <div className="offer-card-right">
                    <Chip
                        label="Breakfast Included"
                        color="success"
                        variant="outlined"
                    />

                    <Typography className="old-price">
                        ₹{hotel.oldPrice}
                    </Typography>

                    <Typography className="new-price">
                        ₹{hotel.newPrice}
                    </Typography>

                    <Typography className="saving-price">
                        You save ₹{hotel.oldPrice - hotel.newPrice}
                    </Typography>

                    <Button
                        variant="contained"
                        className="view-details-btn"
                        onClick={() => navigate(`/view-hotel/${hotel?._id}`)}
                    >
                        View Details
                    </Button>
                </div>
            </CardContent>
        </Card>

    </HotelCardWrapper>
  )
}
const HotelCardWrapper = styled(Box)`
.offer-card {
  display: flex;
  border-radius: 20px !important;
  overflow: hidden;
  margin-bottom: 24px;
}

.offer-card-image-wrapper {
  width: 380px;
  position: relative;
margin: 0 15px ;
  
}

.offer-card-image {
    position: absolute;
  height: 280px;
  width: 100%;
  object-fit: cover;
  top: 50%;
  left:50%;
  transform: translate(-50%, -50%);
  border-radius: 10px;
}

.offer-badge {
  position: absolute !important;
  top: 40px;
  left: 20px;
  font-weight: 700 !important;
}

.offer-card-content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  padding: 32px !important;
}

.offer-card-left {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hotel-name {
  font-weight: 700 !important;
  font-family: "Cormorant Garamond", serif;
  font-size: 30px;
}

.hotel-rating {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hotel-location {
  font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 15px;
    line-height: 25px;
    color: #565555;
}

.hotel-description {
    max-width: 600px;
    font-family: 'Kumbh Sans';
    font-style: normal;
    font-weight: 400;
    font-size: 15px;
    line-height: 25px;
    color: #565555;
}

.hotel-amenities {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.offer-card-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  gap: 14px;
}

.old-price {
  text-decoration: line-through;
  color: gray;
}

.new-price {
  font-size: 36px !important;
  font-weight: 700 !important;
  color: #1976d2;
}

.saving-price {
  color: green;
  font-weight: 600;
}

.view-details-btn {
  margin-top: 16px !important;
  padding: 10px 10px !important;
  border-radius: 10px;
}
`
