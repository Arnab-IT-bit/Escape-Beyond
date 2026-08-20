const express = require('express')
const router = express.Router()
const heroControllers = require('../../controllers/HomePageControllers/heroController')
const {upload} = require('../../middleware/uploadCards')
const {auth, isAdmin} = require('../../middleware/authMiddleware')
const checkPermission = require('../../middleware/checkPermission')

router.post(
    "/homePage/create-hero",
    auth,
    checkPermission("homepage.hero.update"),
    upload.single("bannerImage"),
    heroControllers.createHero
);

router.get(
    "/homePage/get-hero",
    heroControllers.getHero
);

router.put(
    "/homePage/update-hero/:id",
    auth,
    checkPermission("homepage.hero.update"),
    upload.single("bannerImage"),
    heroControllers.updateHero
);

router.delete(
    "/homePage/delete-hero/:id",
    auth,
    checkPermission("homepage.hero.update"),
    heroControllers.deleteHero
);
module.exports = router