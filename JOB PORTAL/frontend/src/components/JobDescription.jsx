import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setSingleJob } from '@/redux/jobSlice'
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant'

const JobDescription = () => {
    const { singleJob } = useSelector(store => store.job)
    const { user } = useSelector(store => store.auth)
    const isInitiallyApplied = singleJob?.applications?.some(
        application => application.applicant?._id === user?._id
    ) || false
    const [isApplied,setIsApplied]=useState(isInitiallyApplied)

    const params = useParams()
    const jobId = params.id
    const dispatch = useDispatch()

    const applyJobHandler = async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true })
            setIsApplied(true)
            const updateSingleJob = {
                ...singleJob,
                applications: [...(singleJob?.applications || []), { applicant: user?._id }]
            }
            dispatch(setSingleJob(updateSingleJob))
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true })
                dispatch(setSingleJob(res.data))
                 setIsApplied(res.data?.applications?.some(
        application => application.applicant?._id === user?._id
    ))
            } catch (error) {
                console.log(error)
            }
        }
        fetchSingleJob()
    }, [jobId, dispatch, user?._id])

    return (
        <div className='mx-auto my-6 max-w-7xl px-4 sm:my-10 sm:px-6 lg:px-8'>
            <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
                <div>
                    <h1 className='font-bold text-xl'>{singleJob?.title}</h1>
                    <div className='mt-4 flex flex-wrap items-center gap-2'>
                        <Badge className="text-blue-700 font-bold" variant='ghost'>{singleJob?.position} Positions</Badge>
                        <Badge className="text-[#f83002] font-bold" variant='ghost'>{singleJob?.jobType}</Badge>
                        <Badge className="text-[#7209b7] font-bold" variant='ghost'>{singleJob?.salary}LPA</Badge>
                    </div>
                </div>
                <Button disabled={isApplied} onClick={isApplied ? null : applyJobHandler}
                 className={`bg-black text-white rounded-lg 
                ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#7209b7] hover:bg-[#5f32ad]'} w-full sm:w-auto`}
                >{isApplied ? "Already Applied" : "Apply Now"}
                </Button>
            </div>
            <h1 className='border-b-2 border border-b-gray-300 font-medium py-4'>Job Description</h1>
            <div className='my-4'>
                <h1 className='font-bold my-1'>Role: <span className='pl-4 font-normal text-gray-800'>{singleJob?.title}</span></h1>
                <h1 className='font-bold my-1'>Location: <span className='pl-4 font-normal text-gray-800'>{singleJob?.location}</span></h1>
                <h1 className='my-1 break-words font-bold'>Description: <span className='pl-2 font-normal text-gray-800 sm:pl-4'>{singleJob?.description}</span></h1>
                <h1 className='font-bold my-1'>Experience: <span className='pl-4 font-normal text-gray-800'>{singleJob?.experienceLevel} yrs</span></h1>
                <h1 className='font-bold my-1'>Salary: <span className='pl-4 font-normal text-gray-800'>{singleJob?.salary}LPA</span></h1>
                <h1 className='font-bold my-1'>Total Applicants: <span className='pl-4 font-normal text-gray-800'>{singleJob?.applications?.length}</span></h1>
                <h1 className='font-bold my-1'>Posted Date: <span className='pl-4 font-normal text-gray-800'>{singleJob?.createdAt.split("T")[0]}</span></h1>
            </div>
        </div>
    )
}

export default JobDescription
