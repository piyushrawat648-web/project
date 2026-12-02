import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { applyjob, getApplicants, getAppliedJobs, updateStatus } from "../controllers/application.controller.js"

const applicationRouter=express.Router()

applicationRouter.get("/apply/:id",isAuth,applyjob)
applicationRouter.get("/get",isAuth,getAppliedJobs)
applicationRouter.get("/:id/applicants",isAuth,getApplicants)
applicationRouter.post("/status/:id/update",isAuth,updateStatus)

export default applicationRouter 