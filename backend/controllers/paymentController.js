const Razorpay = require('razorpay')
const crypto = require('crypto')
const Booking = require('../models/booking.models')
const Hotel = require('../models/HotelModels/hodel.models')
const sendMail = require('../utils/sendmail')

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
})
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.createOrder = async (req, res) => {
    try {
        const {hotelId,checkIn,checkOut,guests} = req.body;
        const hotel = await Hotel.findById(hotelId);

        if (!hotel) {
            return res.status(404).json({
                success: false,
                message: "Hotel not found",
            });
        }
        const nights = Math.ceil((new Date(checkOut) - new Date(checkIn))/(1000 * 60* 60* 24))
        const totalAmount = hotel.newPrice * guests * nights;
        const option = {
            amount: Number(totalAmount) * 100, // Convert ₹ to paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        }

        const order = await razorpay.orders.create(option);
        return res.status(200).json({
            success : true,
            order,
            totalAmount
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

exports.verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, hotelId,checkIn,checkOut,guests} = req.body;
        if(!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !hotelId ||!checkIn ||!checkOut ||!guests){
            return res.status(404).json({
                success : true,
                message : "All fields are required",
            })
        }
        // generate signature
        const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");

        // compare signature
        if(expectedSignature !== razorpay_signature){
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature"
            })
        }
        const hotel = await Hotel.findById(hotelId);

        if (!hotel) {
            return res.status(404).json({
                success: false,
                message: "Hotel not found",
            });
        }
        const nights = Math.ceil(
            (new Date(checkOut) - new Date(checkIn)) /
            (1000 * 60 * 60 * 24)
        );
        const totalPrice = hotel.newPrice * guests * nights;
        //update booking

        const booking = await Booking.create({
            user: req.user.id,
            hotel: hotelId,
            checkIn,
            checkOut,
            guests,
            totalPrice,

            paymentStatus: "Paid",
            bookingStatus: "Confirmed",

            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
            signature: razorpay_signature,
            paidAt: new Date(),
        });
         return res.status(200).json({
            success: true,
            message: "Payment Verified Successfully",
            booking,
        });


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: error.message
        })
    }
}
/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.sendInvoiceEmail = async (req, res) => {
    try {

        const {bookingId} = req.body;
        if (!req.file) {
            return res.status(404).json({
                success: false,
                message: "Invoice PDF is required",
            });
        }
        const booking = await Booking.findById(bookingId).populate("user").populate("hotel");
        if(!booking) {
            return res.status(404).json({
                success: false,
                message : "Booking not found"
            })
        }
        console.log(booking.user.email);
        await sendMail({
            to: booking.user.email,

            subject: "StayNest Booking Confirmation",

            html: `
                <h2>Booking Confirmed 🎉</h2>

                <p>Hello <b>${booking.user.userName}</b>,</p>

                <p>Your booking has been confirmed successfully.</p>

                <h3>Hotel Details</h3>

                <ul>
                    <li><b>Hotel:</b> ${booking.hotel.name}</li>
                    <li><b>Check In:</b> ${new Date(booking.checkIn).toLocaleDateString()}</li>
                    <li><b>Check Out:</b> ${new Date(booking.checkOut).toLocaleDateString()}</li>
                    <li><b>Guests:</b> ${booking.guests}</li>
                    <li><b>Total Paid:</b> ₹${booking.totalPrice}</li>
                </ul>

                <p>Your invoice is attached with this email.</p>

                <p>Thank you for choosing <b>StayNest</b>.</p>
            `,

            attachments: [
                {
                    filename: "StayNest-Invoice.pdf",
                    content: req.file.buffer,
                },
            ],
        });
        return res.status(200).json({
            success: true,
            message : "Ready to send email"
        })


    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}