const mongoose  = require('mongoose')
const contactSchema = new mongoose.Schema({
    address:{
        type: String
    },
    email:{type: String},
    phone:{type: String}
}, {timestamps: true})
module.exports = mongoose.model("Contact", contactSchema)