const express = require('express')
const router = express.Router()
const contactController = require('../../controllers/HomePageControllers/contactController')
const {auth, isAdmin} = require('../../middleware/authMiddleware');
const checkPermission = require('../../middleware/checkPermission');
router.post(
    "/homePage/create-contact",
    auth,
    checkPermission("homepage.contact.update"),
    contactController.createContact
);

router.get(
    "/homePage/get-contact",
    contactController.getContact
);

router.put(
    "/homePage/update-contact/:id",
    auth,
    checkPermission("homepage.contact.update"),
    contactController.updateContact
);

router.delete(
    "/homePage/delete-contact/:id",
    auth,
    checkPermission("homepage.contact.update"),
    contactController.deleteContact
);

module.exports = router