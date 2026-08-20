const express = require('express')
const router = express.Router();
const introController = require('../../controllers/HomePageControllers/introController')
const {auth, isAdmin} = require('../../middleware/authMiddleware');
const checkPermission = require('../../middleware/checkPermission');
router.post(
    "/homePage/create-intro",
    auth,
    checkPermission("homepage.intro.update"),
    introController.createIntro
);

router.get(
    "/homePage/get-intro",
    introController.getIntro
);

router.put(
    "/homePage/update-intro/:id",
    auth,
    checkPermission("homepage.intro.update"),
    introController.updateIntro
);

router.delete(
    "/homePage/delete-intro/:id",
    auth,
    checkPermission("homepage.intro.update"),
    introController.deleteIntro
);

module.exports = router;