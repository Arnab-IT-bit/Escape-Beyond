const mongoose = require('mongoose')
const blogSchema = new mongoose.Schema({
    blogImage: {
        type: String
    },
    title: {
        type: String
    },
    description: {
        type: String
    }

}, {timestamps: true})
module.exports = mongoose.model("BlogCard", blogSchema);