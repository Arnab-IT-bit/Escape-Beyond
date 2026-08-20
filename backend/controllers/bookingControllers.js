const Booking = require('../models/booking.models')

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.createBokking = async (req, res) => {
    try {
        const {hotel, checkIn, checkOut, guests, totalPrice} = req.body;
        console.log(req.user);
        const user = req.user._id;
        

        if(!hotel || !checkIn || !checkOut || !guests || !totalPrice){
            return res.status(400).json({
                message : "All fields are required"
            })
        }
        const booking = await Booking.create({user, hotel, checkIn, checkOut, guests, totalPrice});
        return res.status(201).json({
            status : "SuccessFull",
            message : "booking has conformed",
            booking
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message : error.message
        })
    }
}


/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.getMyBookings = async (req, res) => {
    try {
        
        const bookings = await Booking.find({user : req.user._id}).populate("hotel").sort({createdAt : -1});
        /* populate(hotel) ===> That replace the id by the total hotel body
        {
    "hotel":{
        "_id":"6a579098259d2970ef20f26b",
        "name":"Taj Palace",
        "images":[...],
        "rating":4.8,
        "location":{
            "address":"Delhi"
        }
    }
}===============like this
        */
        return res.status(200).json({
            success: true,
            bookings
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message : error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.getBookingById = async (req, res) => {
    try {
        const {id}  = req.params;
        const booking = await Booking.findById(id).populate("hotel").populate("user", "-password");
        if(!booking){
            return res.status(404).json({
                success : false,
                message : "Booking not found"
            })
        }
        // security check  Users can only access their own bookings.
        // They cannot access other users' bookings even if they know the booking ID.
        if(booking.user._id.toString() != req.user._id.toString()){
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            })
        }
        return res.status(200).json({
            success: true,
            booking
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message : error.message
        })
    }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */

exports.cancelBooking = async (req, res) => {
    try {
        const {id} = req.params;
        const booking = await Booking.findById(id);

        if(!booking){
            return res.status(404).json({
                message : "Booking not found"
            })
        }

        // User can cancel only their own booking
        if(booking.user.toString() != req.user._id.toString()){
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            })
        }

        //prevent cancelling twice

        if(booking.bookingStatus === "Cancelled"){
            return res.status(400).json({
                success : false,
                message : "Booking has already cancelled"
            })
        }
        booking.bookingStatus = "Cancelled"
        await booking.save();

        return res.status(201).json({
            success : true,
            message: "Booking cancelled successfully",
            booking,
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
exports.getInvoice = async (req, res) => {
    try {
        const {bookingId}  = req.params;
        const booking = await Booking.findById(bookingId).populate("hotel").populate("user", "userName email");
        
        if(!booking){
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            })
        }
        const nights = Math.ceil((new Date(booking.checkOut) - new Date(booking.checkIn))/(1000*60*60*24));
        return res.status(201).json({
            success: true,
            message: "Invoice has been generated",
            invoice : {
                bookingId: booking._id,
                paymentId: booking.paymentId,
                customerName: booking.user.userName,
                customerEmail: booking.user.email,

                hotelName: booking.hotel.name,
                hotelAddress: booking.hotel.location.address,
                hotelCity: booking.hotel.location.city,
                checkIn: booking.checkIn,
                checkOut: booking.checkOut,

                guests: booking.guests,
                nights,

                pricePerNight: booking.hotel.newPrice,

                totalAmount: booking.totalPrice,

                paymentStatus: booking.paymentStatus,
                bookingStatus: booking.bookingStatus,

                paidAt: booking.paidAt,
            }
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        }) 
    }
}

// for admin panel I have to built get all bookings
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate("hotel", "name location images").populate("user", "userName email").sort({createdAt: -1});

        return res.status(200).json({
            success: true,
            totalBookings: bookings.length,
            bookings
        })
        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}