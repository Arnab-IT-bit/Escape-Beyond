const jwt = require("jsonwebtoken");
const User = require('../models/user.models');
const { decode } = require("node:punycode");

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.auth = async (req, res, next) => {
    try {
        console.log("===== AUTH START =====");
        const token = req.header("Authorization")?.replace("Bearer ", "");
        

        console.log("TOKEN =", token);

        if (!token) {
            return res.status(401).json({
                message: "Token Missing"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
         console.log("DECODED:", decoded);

        const user = await User.findById(decoded.id).select("-password");
        if(!user){
            return res.status(401).json({
                message: "User not found"

            })
        }
        req.user = user;
         console.log("CALLING NEXT()");

        next();

    } catch (error) {
         console.log(error);
          console.log("AUTH ERROR:", error);
        return res.status(401).json({
            message: error.message
        });
    }
};

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.isAdmin = async (req, res, next) => {
    console.log("Logged in role:", req.user.role);
    if(req.user.role != "Admin" && req.user.role != "Super admin"){
        return res.status(403).json({
            message: "Access denied !!"
        })
    }
    next();
}