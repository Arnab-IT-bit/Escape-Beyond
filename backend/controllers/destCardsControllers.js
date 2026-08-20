const { title } = require("node:process");
const DestCard = require("../models/destCards.models")
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.createCard = async (req, res) => {
    try {

        console.log("Controller reached");
        console.log("BODY:", req.body);
console.log("FILE:", req.file);
        const { heading, desc, status} = req.body;
        const destCard = await DestCard.create ({
            heading,
            desc,
            status,
            image:req.file.filename

        })
        console.log(destCard)
        return res.status(201).json({ destCard, message:"Successfull" })
        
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

exports.getAllCard = async (req, res) => {
    try {

        const dest = await DestCard.find().sort({createdAt: -1})
        console.log(dest)
        return res.status(201).json({
            dest,
            message: "Successfull"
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

exports.updateCard = async (req, res) => {
    try {
        
        const updatedData = {
            heading: req.body.heading,
            desc: req.body.desc
        };
        // check weather the image uplodaed or not
        if(req.file) {
            updatedData.image = req.file.filename
        }

        const updatedCard = await DestCard.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {new: true}
        );
        console.log(updatedCard)
        return res.status(201).json({
            message: "Successfull"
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
exports.deleteCard = async (req, res) => {
    try {

        await DestCard.findByIdAndDelete(req.params.id);
        return res.status(201).json({
            message: "Deleted successfully"
        })
        
    } catch (error) {
        return res.status(500).json({
            message : error.message
        })
    }
}
