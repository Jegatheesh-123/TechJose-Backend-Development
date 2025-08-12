import express from'express'
import Router from express.Router()
import{registerController} from "../userControllers/registerController"
import{loginController} from "../userControllers/loginController"
import{verifyEmail}from "../userControllers/verifyEmailController"
import{forgotPassword} from "../userControllers/forgotPassword"
import{resetPassword} from "../userControllers/resetPasswordController"
 Router.post("/register",registerController)
 Router.post("/login",loginController)
 Router.post("/verify-email",verifyEmail)
 Router.post("/forgot-password",forgotPassword)
 Router.post("/reset-password",resetPassword)

 export default Router;

