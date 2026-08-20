const express = require('express')
const router = express.Router()
const authControllers = require('../controllers/authControllers');
const { auth , isAdmin} = require('../middleware/authMiddleware');
const checkPermission = require('../middleware/checkPermission')

router.post("/sign-up", authControllers.signUp);
router.post("/login",authControllers.login);
router.post("/forgot-password", authControllers.forgotPassword),
router.post("/varify-otp", authControllers.varifyOtp)
router.post("/reset-password",authControllers.resetPassword)
router.get("/me", auth, authControllers.getMe)

router.post("/admin/login", authControllers.adminLogin)
router.put("/:id/role", auth, isAdmin,checkPermission("users.role.update"), authControllers.updateUserRole)


module.exports = router
