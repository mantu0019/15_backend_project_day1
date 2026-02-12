const express = require("express");
const userModel = require("../model/user.model")
const authRouter = express.Router();
const jwt = require("jsonwebtoken")
const crypto = require("crypto");
const autherController = require("../controller/auth.controller")

 

authRouter.post("/register",autherController.registerController)
  


authRouter.post("/login",autherController.loginController)
 

module.exports = authRouter;














