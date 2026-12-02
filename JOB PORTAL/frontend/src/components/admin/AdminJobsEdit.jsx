import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import useGetCompanies from '@/hooks/useGetAllCompany'
import { JOB_API_END_POINT } from '@/utils/constant'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '../ui/select'

const AdminJobsEdit = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const companyState = useSelector(store => store.company)
    const companies = companyState?.companies || []

    useGetCompanies()

    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: "",
        companyId: ""
    })
    const selectedCompany = companies.find(
        company => company._id === input.companyId
    )
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
    const [loadError, setLoadError] = useState("")


    useEffect(() => {
        let isCurrent = true
        const fetchJob = async () => {
            try {
                setFetching(true)
                setLoadError("")

                const res = await axios.get(`${JOB_API_END_POINT}/get/${id}`, {
                    withCredentials: true
                })
                const job = res.data

                if (isCurrent) {
                    setInput({
                        title: job.title || "",
                        description: job.description || "",
                        requirements: job.requirements || "",
                        salary: job.salary ?? "",
                        location: job.location || "",
                        jobType: job.jobType || "",
                        experience: job.experienceLevel ?? "",
                        position: job.position ?? "",
                        companyId: job.company?._id || job.company || ""
                    })
                }
            } catch (error) {
                if (isCurrent) {
                    const message =
                        error.response?.data?.message || "Failed to load job details"
                    setLoadError(message)
                    toast.error(message)
                }
            } finally {
                if (isCurrent) {
                    setFetching(false)
                }
            }
        }

        fetchJob()

        return () => {
            isCurrent = false
        }
    }, [id])

    const changeEventHandler = (e) => {
        const { name, value } = e.target
        setInput(previousInput => ({
            ...previousInput,
            [name]: value
        }))
    }

    const selectChangeHandler = (companyId) => {
        setInput(previousInput => ({
            ...previousInput,
            companyId
        }))
    }

    const submitHandler = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            const res = await axios.put(
                `${JOB_API_END_POINT}/edit/${id}`,
                input,
                { withCredentials: true }
            )

            toast.success(res.data.message || "Job updated successfully")
            navigate("/admin/jobs")
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update job")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <Navbar />

            <div className='my-5 flex w-full items-center justify-center px-4'>
                {fetching ? (
                    <div className='flex items-center gap-2'>
                        <Loader2 className='h-4 w-4 animate-spin' />
                        Loading job...
                    </div>
                ) : loadError ? (
                    <div className='text-center'>
                        <p className='text-red-600'>{loadError}</p>
                        <Button
                            type="button"
                            onClick={() => navigate("/admin/jobs")}
                            className="mt-4"
                        >
                            Back to jobs
                        </Button>
                    </div>
                ) : (
                    <form
                        onSubmit={submitHandler}
                        className='w-full max-w-4xl rounded-md border border-gray-200 p-4 shadow-lg sm:p-8'
                    >
                        <h1 className='font-bold text-xl mb-4'>Edit Job</h1>

                        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
                            <div>
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    value={input.title}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="description">Description</Label>
                                <Input
                                    id="description"
                                    name="description"
                                    value={input.description}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="requirements">Requirements</Label>
                                <Input
                                    id="requirements"
                                    name="requirements"
                                    value={input.requirements}
                                    onChange={changeEventHandler}
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="salary">Salary</Label>
                                <Input
                                    id="salary"
                                    type="number"
                                    step="any"
                                    name="salary"
                                    value={input.salary}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    name="location"
                                    value={input.location}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="jobType">Job Type</Label>
                                <Input
                                    id="jobType"
                                    name="jobType"
                                    value={input.jobType}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="experience">Experience Level</Label>
                                <Input
                                    id="experience"
                                    type="number"
                                    step="any"
                                    name="experience"
                                    value={input.experience}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="position">Number of Positions</Label>
                                <Input
                                    id="position"
                                    type="number"
                                    min="1"
                                    name="position"
                                    value={input.position}
                                    onChange={changeEventHandler}
                                    required
                                    className="my-1"
                                />
                            </div>

                            <div>
                                <Label>Company</Label>
                                <Select
                                    value={input.companyId || undefined}
                                    onValueChange={selectChangeHandler}
                                >
                                    <SelectTrigger className="my-1 w-full">
                                        <SelectValue placeholder="Select a Company">
                                            {selectedCompany?.name}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {companies.map(company => (
                                                <SelectItem
                                                    key={company._id}
                                                    value={company._id}
                                                >
                                                    {company?.name}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading || !input.companyId}
                            className="w-full my-4 bg-black text-white"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                    Please wait
                                </>
                            ) : (
                                "Update Job"
                            )}
                        </Button>
                    </form>
                )}
            </div>
        </div>
    )
}

export default AdminJobsEdit