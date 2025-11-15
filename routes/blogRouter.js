const router = require('express').Router()
const {blogRouter, createBlog, getSingleBlog, updateBlog, deleteBlog} = require("../controller/blogController")

router.get('/', blogRouter)
router.post('/', createBlog)
router.get('/:blogId', getSingleBlog)
router.patch('/:blogId', updateBlog)
router.delete('/:blogId', deleteBlog)








module.exports = router