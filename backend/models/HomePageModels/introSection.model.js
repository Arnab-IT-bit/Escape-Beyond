const mongoose = require('mongoose')
const introSchema = new mongoose.Schema({
    heading: {type: String},
    description: {type: String}
}, {timestamps: true})
module.exports = mongoose.model("Intro", introSchema);