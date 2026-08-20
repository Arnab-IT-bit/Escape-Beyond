const bookingController = require('../controllers/bookingControllers')
const express = require('express')
const router = express.Router();

const {auth, isAdmin} = require('../middleware/authMiddleware')
const checkPermission = require('../middleware/checkPermission');
router.post(
    "/create",
    auth,
    checkPermission("booking.create"),
    bookingController.createBokking
);

router.get(
    "/my-bookings",
    auth,
    checkPermission("booking.view"),
    bookingController.getMyBookings
);

router.get(
    "/:id",
    auth,
    checkPermission("booking.view"),
    bookingController.getBookingById
);

router.patch(
    "/cancel/:id",
    auth,
    checkPermission("booking.cancel"),
    bookingController.cancelBooking
);

router.get(
    "/invoice/:bookingId",
    auth,
    checkPermission("booking.invoice"),
    bookingController.getInvoice
);

router.get(
    "/admin/all",
    auth,
    checkPermission("booking.admin.view"),
    bookingController.getAllBookings
);

module.exports = router