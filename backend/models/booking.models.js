const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        hotel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hotel",
            required: true,
        },

        checkIn: {
            type: Date,
            required: true,
        },

        checkOut: {
            type: Date,
            required: true,
        },

        guests: {
            type: Number,
            required: true,
            min: 1,
        },

        totalPrice: {
            type: Number,
            required: true,
        },

        paymentStatus: {
            type: String,
            enum: ["Pending", "Paid", "Failed", "Refunded"],
            default: "Pending",
        },
        paymentId: {
            type: String,
            default: null,
        },

        orderId: {
            type: String,
            default: null,
        },

        signature: {
            type: String,
            default: null,
        },

        paidAt: {
            type: Date,
            default: null,
        },

        bookingStatus: {
            type: String,
            enum: ["Confirmed", "Cancelled"],
            default: "Confirmed",
        },
        // one day before booking
        reminderSent: {
            type: Boolean,
            default: false
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Booking", bookingSchema);