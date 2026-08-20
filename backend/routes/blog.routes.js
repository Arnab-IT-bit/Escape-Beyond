const express  = require('express')
const router = express.Router();
const blogController = require('../controllers/blogCardsControllers')

const {upload} = require('../middleware/uploadCards');
const {auth, isAdmin} = require('../middleware/authMiddleware');
const checkPermission = require('../middleware/checkPermission');

router.post(
    "/create-blog",
    auth,
    checkPermission("blog.create"),
    upload.single("blogImage"),
    blogController.createBlog
);

router.get(
    "/get-blog",
    blogController.getAllBlogs
);

router.put(
    "/update-blog/:id",
    auth,
    checkPermission("blog.update"),
    upload.single("blogImage"),
    blogController.updateCards
);

router.delete(
    "/delete-blog/:id",
    auth,
    checkPermission("blog.delete"),
    blogController.deleBlog
);

module.exports = router