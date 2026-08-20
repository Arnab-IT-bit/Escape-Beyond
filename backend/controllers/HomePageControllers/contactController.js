const contactModel = require('../../models/HomePageModels/contact.models')
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.createContact = async (req, res) => {
    try {
        const {address, email, phone} = req.body;
        const contact = await contactModel.create({address, email, phone});
        return res.status(201).json({
            message: "Sccessfully Created",
            contact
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
exports.getContact = async (req, res) => {
    try {
        const contact = await contactModel.find();
        return res.status(201).json({
            message: "Successfull",
            contact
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
exports.updateContact = async (req, res) => {
    try {
        const {address, email, phone} = req.body;
        const updatedContact = await contactModel.findByIdAndUpdate(req.params.id,{address, email, phone},{new: true})
        return res.status(201).json({
            message: "Successfully Updated",
            updatedContact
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
exports.deleteContact = async (req, res) => {
    try {
        await contactModel.findByIdAndDelete(req.params.id);
        return res.status(201).json({
            message:"Succesfully deleted",
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}