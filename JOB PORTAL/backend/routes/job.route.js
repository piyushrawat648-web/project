import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { editJob, getAdminJobs, getAllJobs, getJobById, postJob } from "../controllers/job.controller.js"

const jobRouter=express.Router()

jobRouter.post("/post",isAuth,postJob)
jobRouter.get("/get",isAuth,getAllJobs)
jobRouter.get("/getadminjobs",isAuth,getAdminJobs)
jobRouter.get("/get/:id",isAuth,getJobById)
jobRouter.put("/edit/:id",isAuth,editJob)

export default jobRouter