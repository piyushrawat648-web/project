import express from "express"
import { login, logout, register, updateProfile } from "../controllers/user.controller.js"
import isAuth from "../middlewares/isAuth.js"
import { singleUpload } from "../middlewares/multer.js"

const userRouter=express.Router()

userRouter.post("/register",singleUpload,register)
userRouter.post("/login",login)
userRouter.post("/profile/update", isAuth, singleUpload, updateProfile)
userRouter.get("/logout",logout)

export default userRouter 