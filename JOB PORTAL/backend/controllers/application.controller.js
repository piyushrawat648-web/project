import { Application } from "../models/application.model.js"
import { Job } from "../models/job.model.js"

export const applyjob = async (req, res) => {
    try {
        const userId = req.id
        const jobId = req.params.id
        if (!jobId) {
            return res.status(400).json({ message: "job is required" })
        }
        //check if the user has the already applyied for the jobs
        const existingApplication = await Application.findOne({ job: jobId, applicant: userId })

        if (existingApplication) {
            return res.status(400).json({ message: "you have already apply for this job" })
        }
        //check if the job exists
        const job = await Job.findById(jobId)
        if (!job) {
            return res.status(400).json({ message: "job not found" })
        }
        //create a new application
        const newApplication = await Application.create({
            job: jobId,
            applicant: userId
        })
        job.applications.push(newApplication._id)
        await job.save()
        return res.status(201).json({ message: "job applied successfully" })
    } catch (error) {
        return res.status(500).json({ message: `apply job error ${error}` })
    }
}

export const getAppliedJobs = async (req, res) => {
    try {
        const userId = req.id
        const application = await Application.find({ applicant: userId }).sort({ createdAt: -1 }).populate({
            path: "job",
            options: { sort: { createdAt: -1 } },
            populate: {
                path: "company",
                options: { sort: { createdAt: -1 } }
            }
        })
        if (!application) {
            return res.status(404).json({ message: "No application" })
        }
        return res.status(200).json(application)
    } catch (error) {
        return res.status(500).json({ message: `get applied job error ${error}` })
    }
}

export const getApplicants = async (req, res) => {
    try {
        const jobId = req.params.id
        const job = await Job.findById(jobId).populate({
            path: "applications",
            options: { sort: { createdAt: -1 } },
            populate: {
                path: "applicant",
            }
        })
        if (!job) {
            return res.status(400).json({ message: "job not found" })
        }
        return res.status(200).json(job)
    } catch (error) {
        return res.status(500).json({ message: `get applicants error ${error}` })
    }
}

export const updateStatus=async (req,res)=>{
    try {
        const {status}=req.body
        const applicationId=req.params.id
        if(!status){
            return res.status(400).json({ message: "status is required" })
        }
        //find application by applicant id
        const application=await Application.findOne({_id:applicationId})
        if(!application){
            return res.status(404).json({ message: "application not found" })
        }
        //update status
        application.status=status.toLowerCase()
        await application.save()

        return res.status(200).json({message:"status updated successfully"})
    } catch (error) {
        return res.status(500).json({ message: `update status error ${error}` })
    }
}