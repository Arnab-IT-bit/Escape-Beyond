const mongoose = require('mongoose');
const destCardSchema = new mongoose.Schema({

    heading:{
        type: String,
        required: true
    },
    
    desc:{
        type: String,
        required: true
    },
    
    image:{
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "Comming Soon"
    }


} , {timestamps: true})

module.exports = mongoose.model("DestCard", destCardSchema);