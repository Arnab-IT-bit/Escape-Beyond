import { Box, Button, styled } from "@mui/material";
import { useEffect, useState } from "react";
import hotel1 from '../../assets/hotel1.jpg'
import hotel2 from '../../assets/hotel2.jpg'
import hotel3 from '../../assets/hotel3.jpg'
import hotel4 from '../../assets/hotel4.jpg'
import hotel5 from '../../assets/hotel5.jpg'
const API_URL = process.env.REACT_APP_API_URL;
const HotelGallery = ({hotel}) => {
  
  const [currentImage, setCurrentImage] = useState(0);

  const handleThumbnailClick = (index) => {
    setCurrentImage(index);
  }
  useEffect(()=>{
    const interval = setInterval(()=>{
      setCurrentImage((prev) => prev === hotel?.images?.length-1 ? 0 : prev+1)
    },2000)
    return () => clearInterval(interval);
  }, [hotel?.images?.length])
  return (
    <HotelGalleryWrapper>
      <Box className = 'main-image-container'>
        <img src={`${API_URL}${hotel?.images?.[currentImage]}`} alt=""  className="main-image"/>
        <Button variant="contained" className="view-btn"> View Button </Button>
      </Box>
      <Box className = 'thumbnail-container'>
        {
          hotel?.images?.map((hotel, index) => (
            <img key={index}src={`${API_URL}${hotel}`} alt="" srcset="" className={`thumbnail ${
              currentImage === index ? "active" : ""
            }`}
            onClick={() => handleThumbnailClick(index)}/>
          ))
        }
      </Box>

    </HotelGalleryWrapper>
  );
};

export default HotelGallery;
const HotelGalleryWrapper = styled(Box)`
margin-bottom: 50px;
  .main-image-container {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
  }

  .main-image {
    width: 100%;
    height: 500px;
    object-fit: cover;
    display: block;
  }

  .view-btn {
    position: absolute;
    bottom: 20px;
    left: 20px;
    text-transform: none;
    padding: 10px 20px;
    border-radius: 10px;
  }

  .thumbnail-container {
    display: flex;
    gap: 12px;
    margin-top: 20px;
    overflow-x: auto;
    padding-bottom: 5px;
  }

  .thumbnail {
    width: 120px;
    height: 80px;
    object-fit: cover;
    border-radius: 12px;
    cursor: pointer;
    border: 3px solid transparent;
    transition: all 0.3s ease;
  }

  .thumbnail:hover {
    transform: scale(1.05);
  }

  .thumbnail.active {
    border-color: #1976d2;
  }
`;