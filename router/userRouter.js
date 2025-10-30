import express from "express";
import {Register, Login, Profile, ForgetPassword, ResetPassword } from "../controller/UserController.js";
import auth from "../middleware/auth.js"
const router=express.Router();


router.post("/singup",Register)
router.post("/login",Login)
router.get("/profile",auth,Profile)

router.post("/forget-password",ForgetPassword)
router.post("/reset/:token",ResetPassword)

export default router;