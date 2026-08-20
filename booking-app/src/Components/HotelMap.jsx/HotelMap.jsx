import {
    Box,
    Typography,
    Button,
    Stack,
    styled
} from "@mui/material";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import DirectionsIcon from "@mui/icons-material/Directions";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const HotelMap = ({ hotel }) => {

    const lat = Number(hotel?.location?.coordinates?.lat);
    const lng = Number(hotel?.location?.coordinates?.lng);

    if (!lat || !lng) {
        return <Typography>Location unavailable</Typography>;
    }

    return (
        <HotelMapWrapper>
        <Box
        sx={{     
                
        borderRadius: "24px",
        overflow: "hidden",
        border: "3px solid blue",
        background:"linear-gradient(white, white) padding-box, linear-gradient(135deg, #D4AF37, #F7E7A0, #D4AF37) border-box",
        height: "55vh",
        width: "100%",
        borderRadius: "24px",
        overflow: "hidden"
        
            }}
        >
            

            {/* Map */}
            <MapContainer
                center={[lat, lng]}
                zoom={15}
                style={{
                    width:"100%",
                    height:"100%"
                }}
            >
                <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <Marker position={[lat, lng]}>
                    <Popup>
                        <Typography fontWeight={600}>
                            {hotel.name}
                        </Typography>

                        <Typography variant="body2">
                            {hotel.location.address},
                            {" "}
                            {hotel.location.city}
                        </Typography>
                    </Popup>
                </Marker>
            </MapContainer>

            {/* Bottom Gradient */}
            <Box
                sx={{
                    
                    height: "120px",
                    background:
                        "linear-gradient(transparent, rgba(0,0,0,0.35))",
                    pointerEvents: "none"
                }}
            />

            
        </Box>
        {/* Google Maps Button */}
            <Box className = 'map-container'>
                <Button
                variant="contained"
                startIcon={<DirectionsIcon />}
                onClick={() =>
                    window.open(
                        `https://www.google.com/maps?q=${lat},${lng}`,
                        "_blank"
                    )
                }
                sx={{
                    
                    borderRadius: "50px",
                    px: 3,
                    py: 1.2,
                    textTransform: "none",
                    fontWeight: 600,
                    background:
                        "linear-gradient(135deg,#5e4df5,#5942f3)",
                    
                    marginTop:"20px",

                    
                }}
            >
                Open in Google Maps
            </Button>
            </Box>
        </HotelMapWrapper>
        
        
    );
};

export default HotelMap;
const HotelMapWrapper = styled(Box)`
margin-top: 15px;
.map-container {
    display: flex;
    align-items: center;
    justify-content: center;
}
`