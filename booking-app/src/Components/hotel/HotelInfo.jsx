import {
  Box,
  Typography,
  Stack,
  Rating,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import styled from "@emotion/styled";

const HotelInfo = ({hotel}) => {
  return (
    <HotelInfoWrapper>
      <Box
      sx={{
        bgcolor: "#fff",
        
        borderRadius: 3,
        mb: 3,
      }}
    >
      
        
        <h1 className="hotel-name">
        {hotel?.name}
        </h1>
      

      <Stack direction="row" spacing={2} mt={1}>
        <Rating value={hotel?.rating || 0} precision={0.1} readOnly />
        <p> {hotel?.rating} {" "}(128 Reviews)</p>
      </Stack>

      <Stack direction="row" spacing={1} mt={2}>
        <LocationOnIcon color="primary" />
        <p>
          {hotel?.location?.city}{", "}{hotel?.location?.address} 
        </p>
      </Stack>

      <p mt={3} color="text.secondary">
        {hotel?.description}
      </p>
    </Box>
    </HotelInfoWrapper>
    
  );
};

export default HotelInfo;
const HotelInfoWrapper = styled(Box)`
  .hotel-name {
    font-size: 40px;
    font-family: "Cormorant Garamond", serif;
  }
  p{
font-family: 'Kumbh Sans';
font-style: normal;
font-weight: 400;
font-size: 15px;
line-height: 25px;

color: #565555;
  }
`