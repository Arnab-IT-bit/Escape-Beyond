const express = require('express')
const router = express.Router();
const permissionControllers = require('../controllers/permissionControllers');
const { isAdmin, auth } = require('../middleware/authMiddleware');
const checkPermission = require('../middleware/checkPermission');
router.get(
    "/",
    auth,
    checkPermission("permission.view"),
    permissionControllers.getPermissions
);

router.put(
    "/",
    auth,
    checkPermission("permission.update"),
    permissionControllers.updatePermissions
);
module.exports = router