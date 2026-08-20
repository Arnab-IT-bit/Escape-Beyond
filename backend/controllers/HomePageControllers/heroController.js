const heroSection = require('../../models/HomePageModels/heroSection.models')

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.createHero = async (req, res) => {
    try {

        const {smallHeading, mainHeading,subHeading} = req.body;
        const Hero = await heroSection.create({smallHeading, mainHeading, subHeading, bannerImage: req.file.filename})
        return res.status(201).json({
            Hero, message: "Successfull"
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

exports.getHero = async (req, res) => {
    try {
        const Hero = await heroSection.find();
        return res.status(201).json({
            Hero, message: "Sucessfull"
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
exports.updateHero = async(req, res) => {
    try {
        let {smallHeading, mainHeading,subHeading, bannerImage} = req.body;
        if(req.file) {
            bannerImage = req.file.filename
        }
        const updatedHero = await heroSection.findByIdAndUpdate(
            req.params.id,
            {
                smallHeading,
                mainHeading,
                subHeading,
                bannerImage,
            },
            {new: true}
        )
        return res.status(201).json({
            message: "Succesfully Updated",
            updatedHero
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
exports.deleteHero = async(req, res) => {
    try {
        await heroSection.findByIdAndDelete(req.params.id)
        return res.status(201).json({
            message: "successfully deleted"
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
