const { error } = require('node:console');
const User  = require('../models/user.models')
const bcrypt = require('bcryptjs')
const generateOtp  = require('../utils/generateOtp');
const sendMail = require('../utils/sendmail');
const jwt = require('jsonwebtoken')
const Permission = require('../models/permission.models')

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.signUp = async (req, res) => {
    try{

        const {userName, email, password, confirmPassword} = req.body;
        const existingUser = await User.findOne({email})
        if(existingUser) {
            return res.status(400).json({
                message : "User already Exist"
            })
        }
        if(password !== confirmPassword){
            return res.status(400).json({
                message: "Password Doesn't match"
            })
        }

        const hashPassword  = await bcrypt.hash(password, 10);
        // token generation
        
        const user = await User.create({
            userName,
            email,
            password : hashPassword,
            
        })
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        )
        return res.status(201).json({
            user,
            token,
            message: "User created successfully"
        })
    }
    catch(error){
       res.status(500).json({message : error.message})
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.login  = async (req, res) => {
    try {
       
        const {email, password}  = req.body
        const user = await User.findOne({email});
        
        if(!user){
            return res.status(404).json({
                message: "User not found"
            })
        }
        if(user.isBloked){
            return res.status(403).json({
                success: false,
                message: "Your accound has been blocked by the administrator"
            })
        }
        if(user.isDeleted) {
            return res.status(403).json({
                success: false,
                message:"Your account has been deleted. Please contact support.",
            })
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        
        if(!isMatch){
            return res.status(400).json({
                message: "Please enter the correct password"
            })
        }
        // token generation
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        )
        return res.json({
            success: true,
            message: "Login Successful",
            token,
            user:{
                id: user._id,
                userName: user.userName,
                email: user.email,
                role: user.role
            }
        })
        
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.forgotPassword  = async (req, res) => {
    try {
        
        const {email} = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message: "Email not found"
            })
        }
        const otp = generateOtp().toString();
        await sendMail({
            to: email,
            subject: "Password Reset OTP",
            html: `
                <h2>Password Reset OTP</h2>

                <p>Hello <b>${user.userName}</b>,</p>

                <p>Your OTP for password reset is:</p>

                <h1 style="color:#1976d2;">${otp}</h1>

                <p>This OTP is valid for <b>3 minutes</b>.</p>

                <p>If you didn't request this, please ignore this email.</p>

                <br>

                <p>Regards,</p>
                <b>StayNest Team</b>
            `,
        });

        user.otp = otp;
        user.otpExpire = Date.now() + 3* 60* 1000; 
        await user.save();
        return res.status(201).json({
            success: "True",
            message: "Otp has been send successfully",
            otp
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
exports.varifyOtp = async (req, res) => {
    try {

        const {email, otp} = req.body;
        const user  = await User.findOne({
            email, otp, otpExpire:{ $gt : Date.now() }
        });
        if(!user){
            return res.status(400).json({
                message : "Invalid or Expired Otp"
            })
        }
        user.isVarified = true;
        return res.json({
            message: "Otp varified succesfully"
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
exports.resetPassword = async (req, res) => {
    try {

        const {email, password, confirmPassword} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({
                message : "User not found"
            })
        }

        if(password !== confirmPassword) {
            return res.status(200).json({
                message: "Password doesn't match"
            })
        }

        
        console.log("Old Password:", user.password);

    const hashPassword = await bcrypt.hash(password, 10);

    console.log("New Hash:", hashPassword);

    user.password = hashPassword;

    await user.save();

    const updatedUser = await User.findOne({ email });
    console.log("Saved Password:", updatedUser.password);
    return res.status(200).json({
    success: true,
    message: "Password reset successfully"
});
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getMe = async (req, res) => {
    try {
        res.status(201).json({
            success: true,
            user: req.user,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch user",
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.adminLogin = async (req, res) => {
    try {

        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid email"
            })
        }
        // only admin can login here
        if(user.role != "Admin" && user.role != "Super admin" && user.role != "Manager"){
            return res.status(403).json({
                success: false,
                message: "Access denied!! only admin can login here"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: "Password doesn't match"
            })
        }
        // token
        const token = jwt.sign(
            {
                id: user._id,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );
        const permissionDoc = await Permission.findOne({role: user.role})
        return res.status(200).json({
            success: true,
            message: "Admin Login Successful",
            token,
            user: {
                id: user._id,
                userName: user.userName,
                email: user.email,
                role: user.role,
            },
            permissions: permissionDoc?.permissions || []
        })

        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
// update the user roles
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.updateUserRole = async (req, res) => {
    try {
        const {id} = req.params
        const {role} = req.body

        const validRoles = ["Admin","Super admin", "User","Manager","Content Manager","Support Staff"];
        if(!validRoles.includes(role)){
            return res.status(400).json({
                success: false,
                message: "Role is not avalable"
            })
        }
        const user = await User.findByIdAndUpdate(id, {role}, {new: true})

        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Role updated succssfully",
            user
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}