import styled from "@emotion/styled";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  InputAdornment,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import React, { useEffect, useState } from 'react'
import HotelCard from "../Components/HotelCard/HotelCard";
import { ContainerWrapper } from "../Common/ContainerWrapper";
import Header from "../Components/Header/Header";
import { getHotels } from "../apis/apis";

export default function HotelList() {

const [hotelOffers, setHotelOffers] = useState([]);

const fetchHotels = async () => {
  try {
    const res = await getHotels();
    console.log(res)
    setHotelOffers(res.data.hotels);
  } catch (error) {
    console.log(error)
  }
}
useEffect(() => {
  fetchHotels()
},[])



  // pagination and sorting
  const [sortBy, setSortBy] = useState("");
  const [page, setPage] = useState(1);
  const hotelsPerPage = 6;


  // 1. sorting logic================
  const sortHotels = [...hotelOffers].sort((a,b) => {
    switch(sortBy) {
      case "priceLow" : return a.newPrice - b.newPrice;
      case "priceHigh" : return b.newPrice - a.newPrice;
      case "rating" : return b.rating - a.rating;
      case "offer" : return b.offer - a.offer
      default: return 0;
    }
  })


  // 2. pagination logic ==================
  const totalPages = Math.ceil(sortHotels.length / hotelsPerPage)
  const displayHotels = sortHotels.slice((page-1)*hotelsPerPage, page*hotelsPerPage)

  

  return (
    <HotelOfferWrapper>
        <HeaderWrapper>
            <ContainerWrapper>
                <Header/>
            </ContainerWrapper>
        </HeaderWrapper>
        <ContainerWrapper>
        
        <HotelListWrapper>
        <HeroSection>
            <OfferTag>🔥 Limited Time Offers</OfferTag>

            <PageTitle>
            Discover Amazing Hotel Deals
            </PageTitle>

            <PageSubtitle>
            Save more on your next trip with exclusive discounts and premium stays.
            </PageSubtitle>
        </HeroSection>

      <SearchSection>
            <StyledTextField
            placeholder="Search destination..."
            fullWidth
            InputProps={{
                startAdornment: (
                <InputAdornment position="start">
                    <SearchIcon />
                </InputAdornment>
                ),
            }}
            />

            

            <SearchButton variant="contained">
            Search Hotels
            </SearchButton>
      </SearchSection>
      <SortContainer>
          <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>

              <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => {
                      setSortBy(e.target.value);
                      setPage(1);
                  }}
              >
                  <MenuItem value="">
                      Default
                  </MenuItem>

                  <MenuItem value="priceLow">
                      Price: Low to High
                  </MenuItem>

                  <MenuItem value="priceHigh">
                      Price: High to Low
                  </MenuItem>

                  <MenuItem value="rating">
                      Rating
                  </MenuItem>

                  <MenuItem value="offer">
                      Best Offer
                  </MenuItem>
              </Select>
          </FormControl>
      </SortContainer>

      <HotelsSection container spacing={4}>
        {displayHotels.map((hotel) => (
          <Grid size={{ xs: 12 }} key={hotel.id}>
            <HotelCard hotel={hotel}/>
          </Grid>
        ))}
        </HotelsSection>
        <PaginationContainer>
          <Pagination        
            count={totalPages}
            page={page}
            onChange={(event, value) =>

                {
                  setPage(value)
                  console.log("Clicked page:", value);
                }
            }
            color="primary"
            shape="rounded"
          />
        </PaginationContainer>

    </HotelListWrapper>
    </ContainerWrapper>
    </HotelOfferWrapper>
  )
}

const HotelListWrapper = styled(Box)`
  
  min-height: 100vh;
  
  padding: 40px 20px;
`;

const HeroSection = styled(Box)`
  text-align: center;
  margin-bottom: 50px;
`;

const OfferTag = styled(Box)`
  display: inline-block;
  background: #fff4e5;
  color: #ff9800;
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: 600;
  margin-bottom: 20px;
`;

const PageTitle = styled(Typography)`
  font-size: 60px;
  font-weight: 700;
  color: #1f2937;
  font-family: "Cormorant Garamond", serif;
`;

const PageSubtitle = styled(Typography)`
  font-family: 'Kumbh Sans';

font-style: normal;

font-weight: 400;

font-size: 17px;

line-height: 25px;



color: #565555;
  margin-top: 12px;
`;

const SearchSection = styled(Box)`
  background: white;
  padding: 24px;
  border-radius: 20px;
  display: flex;
  align-self: center;
  justify-content: space-between;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 20px;
  margin-bottom: 50px;
  box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.05);
`;

const StyledTextField = styled(TextField)`
  background: white;
`;

const SearchButton = styled(Button)`
  min-width: 180px;
  border-radius: 12px;
  text-transform: none;
  font-size: 16px;
  font-weight: 600;
`;

const HotelsSection = styled(Grid)`
  margin-top: 20px;
`;
const HeaderWrapper = styled(Box)`
    background-color: #79d9ff;
`
const HotelOfferWrapper = styled(Box)`
    
`
const PaginationContainer = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 40px;
`
const SortContainer = styled(Box)`
    width: 280px;
    margin-bottom: 30px;
`;

