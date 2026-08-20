const mongoose = require('mongoose')
const heroSchema = new mongoose.Schema({
    smallHeading : {
        type: String
    },
    mainHeading : {
        type: String
    },
    subHeading: {
        type: String
    },
    bannerImage: {
        type: String
    }

}, {timestamps: true})

module.exports = mongoose.model("HeroSection", heroSchema)