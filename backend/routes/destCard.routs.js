const destCardController = require('../controllers/destCardsControllers')
const express = require("express")
const {upload} = require('../middleware/uploadCards')
const router = express.Router()
const {auth, isAdmin} = require('../middleware/authMiddleware')
const checkPermission = require('../middleware/checkPermission')


router.post(
    "/",
    auth,
    checkPermission("destination.create"),
    upload.single("image"),
    destCardController.createCard
);

router.get(
    "/",
    destCardController.getAllCard
);

router.put(
    "/:id",
    auth,
    checkPermission("destination.update"),
    upload.single("image"),
    destCardController.updateCard
);

router.delete(
    "/:id",
    auth,
    checkPermission("destination.delete"),
    destCardController.deleteCard
);
module.exports = router