const User = require('../models/user.models')
const Review = require('../models/review.models')
const Hotel = require('../models/HotelModels/hodel.models')
const Blog = require('../models/blog.models')
const Booking = require('../models/booking.models')
const Destination = require('../models/destCards.models')


/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getAllUsers = async (req, res) => {
    try {

        const users = await User.find().select("-password").sort({createdAt: -1});
        return res.status(200).json({
            success: true,
            count: users.length,
            users
        });

        
    } catch (error) {
        return res.status(500).json({
            success : false,
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getSingleUser = async (req, res) => {
    try {

        const user = await User.findById(req.params.id).select("-password");
        if(!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        return res.status(200).json({
            success: true,
            user
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message : error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.deleteUser = async (req, res) => {
    try {
        const {id} = req.params
        const user = await User.findById(id);
        if(!user){
            return res.status(404).json({
                success : false,
                message: "User Not found"
            })
        }
        // Prevent deleting yourself
        if (req.user._id.toString() === id) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete your own account.",
            });
        }

        // Prevent deleting Super Admin
        if (user.role === "Super admin") {
            return res.status(400).json({
                success: false,
                message: "Super Admin cannot be deleted.",
            });
        }
        const activeBooking = await Booking.findOne({
            user: id,
            status: {
                $in: ["Pending", "Confirmed", "Upcoming"]
            }
        });

        if (activeBooking) {
            return res.status(400).json({
                success: false,
                message:
                    "This user has active bookings. Cancel or complete them before deleting the account.",
            });
        }
        // Soft Delete
        user.isDeleted = true;
        user.isBlocked = true;
        user.deletedAt = new Date();

        await user.save();

        return res.status(200).json({
            success: true,
            message: "User deleted successfully.",
        });
        
        return res.status(200).json({
            success: true,
            message: "user deleted successfully"
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.getAllReviews = async (req, res) => {
    try {
        const review = await Review.find().populate("user", "userName email").populate("hotel", "name").sort({createdAt: -1});
        return res.status(200).json({
            success: true,
            reviewLength: review.length,
            review
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.dashBoard = async (req, res) => {
    try {
        const [users, hotels, bookings, reviews, blogs, destinations] = await Promise.all([
            User.countDocuments(), Hotel.countDocuments(), Booking.countDocuments(), Review.countDocuments(),
            Blog.countDocuments(), Destination.countDocuments()
        ])

        const revenue = await Booking.aggregate([
            {
                $match: {
                    paymentStatus: "Paid",
                    bookingStatus: {
                        $ne: "Cancelled"
                    }
                },
            },
            {
                $group : {
                    _id: null,
                    totalRevenue : {
                        $sum: "$totalPrice"
                    }
                }
            }
        ])

        const recentBookings = await Booking.find()
            .populate("hotel", "name")
            .populate("user", "userName")
            .sort({ createdAt: -1 })
            .limit(5);

        const recentReviews = await Review.find()
            .populate("hotel", "name")
            .populate("user", "userName")
            .sort({ createdAt: -1 })
            .limit(5);

        return res.status(200).json({
            success: true,
            
            users, hotels, bookings, reviews, blogs, destinations,
            revenue: revenue[0]?.totalRevenue || 0,
            recentBookings,

            recentReviews
            
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.deleteReview = async (req, res) => {
    try {
        const {id} = req.params
        const review = await Review.findById(id);
        if(!review){
            return res.status(404).json({
                success: false,
                message: "Review not found"
            })
        }
        await Review.findByIdAndDelete(id)
        return res.status(200).json({
            success: true,
            message: "Review deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.toggleBlockUser = async (req, res) => {
    try {

        const {id} = req.params;
        const user  = await User.findById(id);
        if(!user){
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        user.isBlocked = !user.isBlocked;
        await user.save();
        return res.status(200).json({
            success: true,
            message: user.isBlocked ? "User Unblocked" : "User Blocked",
            user
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}