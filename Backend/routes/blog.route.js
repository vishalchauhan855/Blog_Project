const express =require("express")
const router=express.Router();
const upload=require("../middlewere/multer");
const { createBlog,getBlog,deleteBlog, updateBlog } = require("../controllers/Blog.contoller");
const { verifyUser } = require("../middlewere/verifiy");


router.post("/createBlog",verifyUser,upload.array("images"),createBlog)
router.get("/getBlog",getBlog)
router.delete("/deleteBlog",deleteBlog)
router.delete("/updateBlog",updateBlog)
module.exports=router