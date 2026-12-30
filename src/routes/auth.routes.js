const { Router } = require("express");
const authcontroller = require("../controllers/auth.controllers")
const authRouter = Router();


/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register",authcontroller.registerUserController) //middleware function jo userRegisterController ko use krta hai aur /register route ke liye handle krta hai.


/**
 * @route POST /api/auth/login
 * @description Login user with email and password
 *@access Public
 */
authRouter.post("/login", authcontroller.loginUserController)//middleware function jo loginusercontroller ko use krta hai or login route handle krta hai.



module.exports = authRouter