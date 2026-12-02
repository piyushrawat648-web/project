import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'

const isResume = true
const Profile = () => {
    useGetAppliedJobs()
    const [open, setOpen] = useState(false)
    const {user} =useSelector(state=>state.auth)
    return (
        <div  >
            <Navbar />
            <div className='mx-auto my-5 max-w-4xl rounded-2xl border border-gray-200 bg-white p-4 sm:p-8'>
                <div className='flex flex-col justify-between gap-4 sm:flex-row'>
                    <div className='flex min-w-0 items-center gap-4'>
                        <Avatar className="h-16 w-16 shrink-0 sm:h-24 sm:w-24">
                            <AvatarImage src={user?.profile?.profilePhoto}
                                alt="profile" />
                        </Avatar>
                        <div>
                            <h1 className='break-words text-xl font-medium'>{user?.fullName}</h1>
                            <p className='break-words'>{user?.profile?.bio}</p>
                        </div>
                    </div>
                    <Button variant='outline' 
                    className="text-right border border-gray-200 hover:bg-gray-300"
                   onClick={()=>setOpen(true)} ><Pen />
                    </Button>
                </div>
                <div className='my-5'>
                    <div className='flex items-center gap-3 my-2'>
                        <Mail />
                        <span>{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-3 my-2'>
                        <Contact />
                        <span>{user?.phoneNumber}</span>
                    </div>
                </div>
                <div className='my-5'>
                    <h1>Skills</h1>
                    <div className='flex flex-wrap items-center gap-1'>
                        {
                            user?.profile?.skills.length != 0 ? user?.profile?.skills.map((item, index) => <Badge
                             className="bg-black text-white" key={index}>{item}</Badge>) : 
                             <span>Na</span>
                        }
                    </div>
                </div>
                <div className='grid w-full max-w-sm items-center gap-1.5'>
                    <Label className="text-md font-bold">Resume</Label>
                    {
                        isResume ? <a className='w-full break-all text-blue-500 hover:underline' target='blank' href={user?.profile?.resume}
                        >{user?.profile?.resumeOriginalName}</a> :
                            <span>NA</span>
                    }
                </div>
            </div>
            <div className='mx-auto max-w-4xl rounded-2xl bg-white px-4 sm:px-0'>
                <h1 className='my-5 text-lg font-bold'>Applied Jobs</h1>
                <AppliedJobTable />
            </div>
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    )
}

export default Profile
