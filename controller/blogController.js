const Blog = require('../models/blog')


const blogRouter = async (req, res) => {
    try {
        const blog = await Blog.find({})
        res.status(200).json({success: true, blog})
    } catch (error) {
        res.status(500).json({success: false, error })
    }
}

const createBlog = async (req, res) => {
    try {
        const blog = await Blog.create(req.body);
        res.status(201).json({ success: true, blog: blog})
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
}

const getSingleBlog = async (req, res) => {
    const {blogId } = req.params
    try {
        const blog = await Blog.findById({_id: blogId})
        res.status(200).json({ success: true, blog})
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
    
}

const updateBlog = async (req, res) => {
    const { blogId } = req.params
    try {
        const blog = await Blog.findByIdAndUpdate({_id: blogId}, req.body, {new: true})
        res.status(200).json({ success: true, blog})
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
    
}


const deleteBlog = async (req, res) => {
    const { blogId } = req.params
    try {
        const blog = await Blog.findByIdAndDelete({_id: blogId})
        res.status(200).json({ success: true, message: "Blog deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
}

module.exports = {blogRouter, createBlog, getSingleBlog, updateBlog, deleteBlog}