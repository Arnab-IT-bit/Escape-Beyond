const mongoose  = require('mongoose')

const userSchema =  new mongoose.Schema({

    userName:{
        type: String,
        required: true,
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    role:{
        type: String,
        enum:["Admin","Super admin", "User","Manager","Content Manager","Support Staff"],
        default: "User"
    },
    otp: String,
    otpExpire : Date,
    
    isBlocked:{
        type: Boolean,
        default: false
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },

    deletedAt: {
        type: Date,
        default: null,
    },



    
},{timestamps : true})

const User = mongoose.model("User", userSchema)
module.exports = User