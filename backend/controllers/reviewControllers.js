const Booking = require('../models/booking.models')
const Hotel = require('../models/HotelModels/hodel.models')
const Review = require('../models/review.models')
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.createReview = async (req, res) => {
    try {

        const {bookingId, rating, comment} = req.body;
        if(!bookingId || !rating || !comment) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        // find the booking
        const booking = await Booking.findById(bookingId)
        if(!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            })
        }
        // only booking owner can review
        if(booking.user.toString() != req.user.id){
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            })
        }
        // Booking must be confirmed
        if(booking.bookingStatus != "Confirmed"){
            return res.status(400).json({
                success: false,
                message: "Booking is not confirmed"
            })
        }
        // payment must be completed
        if(booking.paymentStatus != "Paid"){
            return res.status(400).json({
                success: false,
                message: "Payment not confirmed"
            })
        }
        // only one review per booking
        const alreadyReviewed = await Review.findOne({booking: bookingId})
        if(alreadyReviewed){
            return res.status(400).json({
                success: false,
                message: "Review has already submitted"
            })
        }
        // a user can review only after his stay is complete
        if (new Date() < new Date(booking.checkOut)) {
            return res.status(400).json({
                success: false,
                message: "You can review only after your stay is completed",
            });
        }
        const review = await Review.create({
            user: req.user.id,
            hotel: booking.hotel,
            booking: bookingId,
            rating, 
            comment
        })
        const hotelReviews = await Review.find({ hotel: booking.hotel,});

        const totalReviews = hotelReviews.length;

        const averageRating = hotelReviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;

        await Hotel.findByIdAndUpdate(
            booking.hotel,
            {
                rating: averageRating.toFixed(1),
                reviews: totalReviews,
            },
            {
                new: true,
            }
        );
        return res.status(201).json({
            success: true,
            message: "Review added successfully",
            review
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

exports.getHotelReviews = async (req, res) => {
    try {
        const {hotelId} = req.params
        const reviews = await Review.find({hotel : hotelId}).populate("user", "userName").sort({createdAt: -1});
        return res.status(200).json({
            success: true,
            totalReviews: reviews.length,
            reviews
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

exports.updateReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { rating, comment } = req.body;

        const review = await Review.findById(id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found",
            });
        }

        // Only review owner can update
        if (review.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        review.rating = rating;
        review.comment = comment;

        await review.save();

        // Recalculate hotel rating
        const hotelReviews = await Review.find({
            hotel: review.hotel,
        });

        const totalReviews = hotelReviews.length;

        const averageRating =
            hotelReviews.reduce((sum, item) => sum + item.rating, 0) /
            totalReviews;

        await Hotel.findByIdAndUpdate(
            review.hotel,
            {
                rating: Number(averageRating.toFixed(1)),
                reviews: totalReviews,
            },
            {
                new: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Review updated successfully",
            review,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.deleteReview = async (req, res) => {
    try {

        const { id } = req.params;

        const review = await Review.findById(id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Review not found",
            });
        }

        // Only review owner can delete
        if (review.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const hotelId = review.hotel;

        await Review.findByIdAndDelete(id);

        // Recalculate rating
        const hotelReviews = await Review.find({
            hotel: hotelId,
        });

        const totalReviews = hotelReviews.length;

        const averageRating =
            totalReviews === 0
                ? 0
                : hotelReviews.reduce(
                      (sum, item) => sum + item.rating,
                      0
                  ) / totalReviews;

        await Hotel.findByIdAndUpdate(
            hotelId,
            {
                rating: Number(averageRating.toFixed(1)),
                reviews: totalReviews,
            },
            {
                new: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Review deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};