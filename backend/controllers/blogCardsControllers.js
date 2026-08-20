const blogCards = require('../models/blog.models');

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.createBlog = async(req, res) => {
    try {
        
        const {title, description} = req.body;
        const blog = await blogCards.create({
            title, description, blogImage:req.file.filename
        })
        return res.status(201).json({
            message: "Successfully Created",
            blog
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getAllBlogs = async (req, res) => {
    try {
        
        const blogs = await blogCards.find().sort({createdAt: -1});
        return res.status(201).json({
            message: "Successfull",
            blogs
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.updateCards = async(req, res) => {
    try {

        let {title, description, blogImage} = req.body;
        //if there is file in req
        if(req.file){
            blogImage = req.file.filename
        }
        const updatedData = await blogCards.findByIdAndUpdate(req.params.id, {title, description, blogImage},{new: true})
        return res.status(201).json({
            message: "Successfully updated",
            updatedData
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.deleBlog = async (req, res) => {
    try {

        await blogCards.findByIdAndDelete(req.params.id);
        return res.status(201).json({
            message: "Successfully deleted"
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}