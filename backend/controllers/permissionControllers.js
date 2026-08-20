
const Permission = require('../models/permission.models');
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getPermissions = async (req, res) => {
    try {
        const permissions = await Permission.find();
        return res.status(200).json({
            success: true,
            permissions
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

exports.updatePermissions = async (req, res) => {
    try {

        const {role, permissions} = req.body;
        if(!role || !permissions) {
            return res.status(400).json({
                success: false,
                message: "All field are required"
            })
        }

        const updatedPermissions = await Permission.findOneAndUpdate(
            {role},
            {permissions},
            {
                new: true,
                upsert: true
            }
        )
        return res.status(200).json({
            success: true,
            updatedPermissions
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}