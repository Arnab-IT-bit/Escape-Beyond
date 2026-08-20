const express = require('express')
const router = express.Router();
const paymentController = require('../controllers/paymentController')
const {auth} = require('../middleware/authMiddleware');
const multer = require('multer');

const storage = multer.memoryStorage();
const upload = multer({storage})
router.post("/create-order", auth, paymentController.createOrder)
router.post(
    "/verify-payment",
    auth,
    paymentController.verifyPayment
);
router.post("/send-invoice-email", auth, upload.single("invoice"), paymentController.sendInvoiceEmail)
module.exports = router