// utils/geocodeAddress.js

const axios = require("axios");

const geocodeAddress = async (address) => {
    try {
        const response = await axios.get(
            "https://nominatim.openstreetmap.org/search",
            {
                params: {
                    q: address,
                    format: "json",
                    limit: 1
                },
                headers: {
                    "User-Agent": "HotelBookingApp/1.0"
                }
            }
        );

        if (!response.data.length) {
            throw new Error("Location not found");
        }

        return {
            lat: parseFloat(response.data[0].lat),
            lng: parseFloat(response.data[0].lon)
        };

    } catch (error) {
        throw new Error("Failed to fetch coordinates");
    }
};

module.exports = geocodeAddress;