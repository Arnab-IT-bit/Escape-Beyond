const express = require('express')
const router = express.Router();
const {auth, isAdmin} = require('../middleware/authMiddleware')
const adminController = require('../controllers/adminControllers')
const checkPermission = require('../middleware/checkPermission')

router.get("/users", auth,checkPermission("users.view") ,adminController.getAllUsers)
router.delete("/user-delete/:id", auth, checkPermission("user.delete"), adminController.deleteUser)
router.get("/reviews",auth, checkPermission("review.view"), adminController.getAllReviews)
router.get("/dashboard", auth, checkPermission("dashboard.view"), adminController.dashBoard)
router.delete("/delete-review/:id", auth, checkPermission("review.delete"), adminController.deleteReview)
router.put(
    "/toggle-user-block/:id",
    auth,
    checkPermission("user.block"),
    adminController.toggleBlockUser
);
router.get(
    "/user/:id",
    auth,
    checkPermission("users.view"),
    adminController.getSingleUser
);


module.exports = router