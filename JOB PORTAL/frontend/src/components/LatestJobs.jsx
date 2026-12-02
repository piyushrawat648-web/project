import React from 'react'
import LatestJobCards from './LatestJobCards'
import { useSelector } from 'react-redux'

// const randomJobs=[1,2,3,4,5,6,7,8]
const LatestJobs = () => {
 const {allJobs}=useSelector(store=>store.job)
  return (
    <div className='mx-auto my-12 max-w-7xl px-4 sm:my-20 sm:px-6 lg:px-8'>
      <h1 className='text-2xl font-bold sm:text-4xl'><span className='text-[#6a38c2]
      '>Latest & Top</span>Job Openings</h1>
      <div className='my-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
         {
            allJobs.length <=0 ? <span>No Job Available</span> :
             allJobs?.slice(0,6).map((job)=><LatestJobCards key={job?._id} job={job} />)
        }
      </div>
       
    </div>
  )
}

export default LatestJobs
