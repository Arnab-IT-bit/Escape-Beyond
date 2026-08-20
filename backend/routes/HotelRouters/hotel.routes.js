const express = require("express");
const router = express.Router();

const hotelController = require("../../controllers/HotelControllers/hotelControllers");
const { uploadHotels } = require("../../middleware/uploadCards");
const {auth, isAdmin} = require('../../middleware/authMiddleware')
const checkPermission = require('../../middleware/checkPermission')
router.post(
    "/create-hotel",
     auth, isAdmin, 
    checkPermission("hotel.create"),
    uploadHotels.array("images", 10),
    hotelController.createHotel
);

router.get("/get-all-hotels", hotelController.getAllHotels);

router.get("/get-hotel/:id",  hotelController.getSingleHotel);


router.put(
    "/update-hotel/:id",
     auth, isAdmin, 
    uploadHotels.array("images", 10),
    checkPermission("hotel.update"),
    hotelController.updateHotel
);

router.delete("/delete-hotel/:id",  auth, isAdmin,checkPermission("hotel.delete"), hotelController.deleteHotel);

module.exports = router;