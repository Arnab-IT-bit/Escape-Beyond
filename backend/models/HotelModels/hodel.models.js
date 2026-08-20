const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    name: {
        type: String,
        required: true
    },

    location: {
        city:{
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },

        coordinates: {
            lat: Number,
            lng: Number
        }
    },

    description: {
        type: String,
        required: true
    },

    images: [{
        type: String
    }],

    offer: Number,

    oldPrice: Number,

    newPrice: Number,

    rating: Number,

    reviews: Number,

    amenities: [{
        type: String
    }]
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Hotel", hotelSchema);