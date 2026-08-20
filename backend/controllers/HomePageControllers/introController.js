const IntroSchema = require('../../models/HomePageModels/introSection.model')
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.createIntro = async (req, res) => {
    try {
        
        const {heading, description} = req.body;
        const intro = await IntroSchema.create({heading, description})
        return res.status(201).json({
            message: "SuccessFull",
            intro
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

exports.getIntro = async (req, res) => {
    try {

        const intro = await IntroSchema.find();
        return res.status(201).json({
            message:"Succesfull",
            intro
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.status
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.updateIntro = async (req, res) => {
    try {
        
        const {heading, description} = req.body;
        const updatedIntro = await IntroSchema.findByIdAndUpdate(
            req.params.id,
            {heading, description},
            {new: true}
        )
        return res.status(201).json({
            message: "Successfully Updated"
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
exports.deleteIntro = async (req, res) => {
    try {

        await IntroSchema.findByIdAndDelete(req.params.id);
        return res.status(201).json({
            message: "Successfully deleted"
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}