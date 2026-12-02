import { Job } from "../models/job.model.js"

export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body
        const userId = req.id
        if (!title || !description || !requirements || !salary || !location ||
            !jobType || !experience || !position || !companyId
        ) {
            return res.status(400).json({ message: "something is missing" })
        }
        const job = await Job.create({
            title,
            description,
            requirements,
            salary: Number(salary),
            location,
            jobType,
            experienceLevel: experience,
            position,
            company: companyId,
            created_by: userId
        });
        return res.status(201).json({ message: "new job created successfully", job })
    } catch (error) {
        return res.status(500).json({ message: `Post job error ${error}` })
    }
}

export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || ""
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } }
            ]
        }
        const jobs = await Job.find(query).populate({ path: "company" }).sort({ createdAt: -1 })
        if (!jobs) {
            return res.status(404).json({
                message: "jobs not found"
            })
        }
        return res.status(200).json(jobs)
    } catch (error) {
        return res.status(500).json({ message: `get all job error ${error}` })
    }
}

export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id
        const job = await Job.findById(jobId).populate({
            path: "applications",
            populate: {
                path: "applicant",
                select: "_id"
            }
        })
        if (!job) {
            return res.status(404).json({
                message: "job not found"
            })
        }
        return res.status(200).json(job)
    } catch (error) {
        return res.status(500).json({ message: `get job by id error ${error}` })
    }
}

export const getAdminJobs = async (req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path:'company',
            createdAt:-1
        });
        if (!jobs) {
            return res.status(404).json({
                message: "jobs not found"
            })
        }
        res.set("Cache-Control", "no-store")
        return res.status(200).json(jobs)
    } catch (error) {
        return res.status(500).json({ message: `get admin jobs error ${error}` })
    }
}

export const editJob = async (req, res) => {
    try {
        const {
            title,
            description,
            requirements,
            salary,
            location,
            jobType,
            experience,
            position,
            companyId
        } = req.body

        const updateData = {}

        if (title !== undefined) updateData.title = title
        if (description !== undefined) updateData.description = description
        if (requirements !== undefined) updateData.requirements = requirements
        if (salary !== undefined) updateData.salary = Number(salary)
        if (location !== undefined) updateData.location = location
        if (jobType !== undefined) updateData.jobType = jobType
        if (experience !== undefined) updateData.experienceLevel = Number(experience)
        if (position !== undefined) updateData.position = Number(position)
        if (companyId !== undefined) updateData.company = companyId

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "no job details provided to update" })
        }

        const job = await Job.findOneAndUpdate(
            { _id: req.params.id, created_by: req.id },
            { $set: updateData },
            { new: true, runValidators: true }
        )

        if (!job) {
            return res.status(404).json({ message: "job not found" })
        }

        return res.status(200).json({
            message: "job updated successfully",
            job
        })
    } catch (error) {
        return res.status(500).json({ message: `Edit job error ${error}` })
    }
}