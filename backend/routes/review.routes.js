const express = require('express')
const router = express.Router();
const {auth} = require('../middleware/authMiddleware')
const reviewController = require('../controllers/reviewControllers');
const checkPermission = require('../middleware/checkPermission');

router.post("/create-review", auth, reviewController.createReview)
router.get("/hotel/:hotelId", reviewController.getHotelReviews)
router.put("/update-review/:id", auth, reviewController.updateReview);
router.delete("/delete-review/:id", auth,reviewController.deleteReview);

module.exports = router