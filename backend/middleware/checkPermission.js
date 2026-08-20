const Permission = require('../models/permission.models')

const checkPermission =  (permission) => {
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
    return async (req, res, next) => {
        console.log(">>> ENTERED checkPermission <<<");
        try {

            // super admin can do anything
            if(req.user.role == "Super admin"){
                return next()
            }
            console.log("Logged in role:", req.user.role);
            console.log("Required permission:", permission);

            const rolePermission = await Permission.findOne({role : req.user.role})
            console.log("Permission document:", rolePermission);

            if (rolePermission) {
                console.log("Permissions:", rolePermission.permissions);
            }

            if(!rolePermission){
                return res.status(403).json({
                    success: false,
                    message : "No permission is assingned to this role"
                })
            }
            const hasPermission = rolePermission.permissions.includes(permission)
            console.log("Has permission:", hasPermission);
            if(!hasPermission){
                return res.status(403).json({
                    success: false,
                    message: "This permission is assigned to this role"
                })
            }
            return next()
            
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
}
module.exports = checkPermission