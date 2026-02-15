// const express=require("express")
// const router=express.Router()

const { get } = require('mongoose')
const { signup, login,logout, getProfle,checkAuth } = require('../controllers/user.controller')
const{createBlog}=require("../controllers/Blog.contoller")
const { verifyUser } = require('../middlewere/verifiy')

const router =require('express').Router()

router.post('/signup',signup)
router.post("/login",login)
router.get("/getProfile", verifyUser,getProfle)
router.get("/checkAuth",verifyUser,checkAuth)
router.get("/logout",verifyUser,logout)


module.exports=router