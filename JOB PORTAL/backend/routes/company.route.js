import express from "express"
import { getCompany, getCompanyById, registerCompany, updateCompany } from "../controllers/company.controller.js"
import isAuth from "../middlewares/isAuth.js"
import { singleUpload } from "../middlewares/multer.js"

const companyRouter=express.Router()

companyRouter.post("/register",isAuth,registerCompany)
companyRouter.get("/get",isAuth,getCompany)
companyRouter.get("/get/:id",isAuth,getCompanyById)
companyRouter.put("/update/:id",isAuth,singleUpload,updateCompany)

export default companyRouter 