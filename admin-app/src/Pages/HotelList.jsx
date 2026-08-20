import React, { useEffect, useState } from "react";


import {
    Avatar,
    AvatarGroup,
  Box,
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useNavigate } from "react-router-dom";
import DeleteHotel from "../component/Editors/HotelEditor/DeleteHotel";
import { deleteHotel, getAllHotels } from "../apis/hotelApis";
import { useSnackbar } from "../component/Alearts/SnackbarContext";


const hotels = [
  {
    id: 1,
    name: "The Grand Heritage",
    city: "New Delhi",
    images:
      ["https://images.unsplash.com/photo-1566073771259-6a8506099945"],
    newPrice: 6400,
    rating: 4.6,
    offer: 20,
    status: "Active",
  },
  {
    id: 2,
    name: "Sea Breeze Resort",
    city: "Goa",
    images:
     [ "https://images.unsplash.com/photo-1582719508461-905c673771fd"],
    newPrice: 6300,
    rating: 4.8,
    offer: 30,
    status: "Active",
  },
  {
    id: 3,
    name: "Royal Palace Residency",
    city: "Jaipur",
    images:
      ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"],
    newPrice: 5400,
    rating: 4.5,
    offer: 25,
    status: "Inactive",
  },
    {
    id: 4,
    name: "The Grand Heritage",
    city: "New Delhi",
    images:
      ["https://images.unsplash.com/photo-1566073771259-6a8506099945"],
    newPrice: 6400,
    rating: 4.6,
    offer: 20,
    status: "Active",
  },
  {
    id: 5,
    name: "Sea Breeze Resort",
    city: "Goa",
    images:
     [ "https://images.unsplash.com/photo-1582719508461-905c673771fd"],
    newPrice: 6300,
    rating: 4.8,
    offer: 30,
    status: "Active",
  },
  {
    id: 6,
    name: "Royal Palace Residency",
    city: "Jaipur",
    images:
      ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"],
    newPrice: 5400,
    rating: 4.5,
    offer: 25,
    status: "Inactive",
  },
    {
    id: 7,
    name: "The Grand Heritage",
    city: "New Delhi",
    images:
      ["https://images.unsplash.com/photo-1566073771259-6a8506099945"],
    newPrice: 6400,
    rating: 4.6,
    offer: 20,
    status: "Active",
  },
  {
    id: 8,
    name: "Sea Breeze Resort",
    city: "Goa",
    images:
     [ "https://images.unsplash.com/photo-1582719508461-905c673771fd",],
    newPrice: 6300,
    rating: 4.8,
    offer: 30,
    status: "Active",
  },
  {
    id: 9,
    name: "Royal Palace Residency",
    city: "Jaipur",
    images:
      ["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"],
    newPrice: 5400,
    rating: 4.5,
    offer: 25,
    status: "Inactive",
  },
];

export default function HotelList() {
  const navigate = useNavigate()
  const {showSnackbar} = useSnackbar()

  const [hotelList, setHotelList] = useState(null);
  // get the sata from data base
  const fetchHotels = async () => {
    try {
      const res = await getAllHotels();
      console.log(res)
      setHotelList(res.data.hotels)
    } catch (error) {
      console.log(error)
    }
  }
   useEffect(() => {fetchHotels()}, [])
  
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const openDeleteDialog = (hotel) => {
    setSelectedHotel(hotel);
    setOpenDelete(true)
  }
  const handleDeleteHotel = async(item) => {
    try {

      await deleteHotel(item);
      fetchHotels()
      setOpenDelete(false)
      showSnackbar("Hotel deleted successfully")
      
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <HotelListWrapper>
      <Box className="admin-hotel-list">

      <Box className="hotel-header">
        <Typography className="page-title">
          Hotel Management
        </Typography>

        <Button
          variant="contained"
          className="add-hotel-btn"
          onClick={() => navigate("/admin/hotels/create")}
        >
          Add Hotel
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>

          <TableHead sx={{
                    bgcolor:"#1866ee!important",
                    "& .MuiTableCell-root": {
              color: "#fff",
              fontWeight: 400,
              fontSize:15
            },
                    
          }}>
            <TableRow>
              <TableCell align="center">Hotel</TableCell>
              <TableCell align="center">City</TableCell>
              <TableCell align="center">Price</TableCell>
              <TableCell align="center">Rating</TableCell>
              <TableCell align="center">Offer</TableCell>
              <TableCell align="center">Images</TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {hotelList?.map((hotel) => (
              <TableRow key={hotel.id} hover>

                <TableCell  align="center">
                  <Typography className="hotel-name">
                    {hotel.name}
                  </Typography>
                </TableCell>

                <TableCell  align="center">
                  {hotel.location.city}
                </TableCell>

                <TableCell  align="center">
                  ₹{hotel.newPrice}
                </TableCell>

                <TableCell  align="center">
                  ⭐ {hotel.rating}
                </TableCell>

                <TableCell  align="center">
                  {hotel.offer}% OFF
                </TableCell>

                <TableCell  align="center">
                
                    
                      <Box className = "hotel-image">
                        <Avatar
                          
                          src={`http://localhost:5000${hotel?.images?.[0]}`}
                        />
                      </Box>
                   
                  
                </TableCell>

                <TableCell  align="center">
                  <Box className={`status active`}>
                    Active
                  </Box>
                </TableCell>

                <TableCell  align="center">
                  <Box className="action-buttons">
                    <Button
                      size="small"
                      variant="outlined"
                      sx= {{borderColor: "#2563EB",
                            color: "#2563EB",
                            fontWeight: 600,
                            "&:hover": {
                              backgroundColor: "#DBEAFE",
                              borderColor: "#1D4ED8",
                            },
                      }}
                      onClick={() => navigate(`/admin/hotels/${hotel._id}`)}
                    >
                      <VisibilityOutlinedIcon/>
                    </Button>

                    

                    <Button
                      size="small"
                     
                      variant="outlined"
                      sx={{
                        backgroundColor: "#FEF2F2",
                        borderColor: "#DC2626",
                        color: "#DC2626",
                        fontWeight: 600,
                        "&:hover": {
                          backgroundColor: "#FEE2E2",
                          borderColor: "#B91C1C",
                        },
                      }}
                      onClick={() => openDeleteDialog(hotel)}
                    >
                      <DeleteOutlineOutlinedIcon/>
                    </Button>
                    <DeleteHotel open={openDelete} setOpen={setOpenDelete} hotelName={selectedHotel?.name} handleDelete={()=>handleDeleteHotel(selectedHotel?._id)}/>
                  </Box>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>

        </Table>
        
      </TableContainer>

    </Box>
    </HotelListWrapper>
  );
}

const HotelListWrapper = styled(Box)`
  .admin-hotel-list {
  padding: 30px;
}

.hotel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.page-title {
  font-size: 32px !important;
  font-weight: 700 !important;
  font-family: "Cormorant Garamond", serif;
}

.add-hotel-btn {
  text-transform: none !important;
}

.hotel-name {
  font-weight: 700 !important;
  font-size: 20px;
  font-family: "Cormorant Garamond", serif;
}

.action-buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.status {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  
}

.status.active {
  background-color: #dff5e8;
  color: #1d7f3f;
  
}

.status.inactive {
  background-color: #fde2e2;
  color: #b42318;
}
.hotel-image {
  display: flex;
  justify-content: center;
  align-items: center;
}
`;

