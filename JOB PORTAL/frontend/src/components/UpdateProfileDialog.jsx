import React, { useState } from 'react'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog'
import { Label } from './ui/label'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Loader2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setUser } from '@/redux/authSlice'
import { USER_API_END_POINT } from '@/utils/constant'

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false)
    const { user } = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const [input, setInput] = useState({
        fullName: user?.fullName,
        email: user?.email,
        phoneNumber: user?.phoneNumber,
        bio: user?.profile?.bio,
        skills: Array.isArray(user?.profile?.skills)
    ? user.profile.skills.join(", ")
    : user?.profile?.skills || "",
        file: user?.profile?.resume
    })

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0]
        setInput({ ...input, file })
    }

    const submitHandler = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append("fullName", input.fullName)
        formData.append("email", input.email)
        formData.append("phoneNumber", input.phoneNumber)
        formData.append("bio", input.bio)
        formData.append("skills", input.skills)
        if (input.file) {
            formData.append("file", input.file)
        }
        try {
            setLoading(true)
            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                withCredentials: true
            })
            dispatch(setUser(res.data.user))
            console.log(res.data)
        } catch (error) {
            console.log(error)
        }
        finally{
            setLoading(false)
        }
        setOpen(false)
    }

    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-106.25">
                    <DialogHeader>
                        <DialogTitle>
                            Update Profile
                        </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={submitHandler}>
                        <div className='grid gap-4 py-4'>
                            <div className='grid grid-cols-1 items-center gap-2 sm:grid-cols-4 sm:gap-4'>
                                <Label htmlFor="fullName" className="sm:text-right">Name</Label>
                                <Input id="fullName" className="sm:col-span-3" name="fullName" value={input.fullName}
                                    onChange={changeEventHandler} />
                            </div>
                            <div className='grid grid-cols-1 items-center gap-2 sm:grid-cols-4 sm:gap-4'>
                                <Label htmlFor="email" className="sm:text-right">Email</Label>
                                <Input id="email" className="sm:col-span-3" name="email" type="email" value={input.email}
                                    onChange={changeEventHandler} />
                            </div>
                            <div className='grid grid-cols-1 items-center gap-2 sm:grid-cols-4 sm:gap-4'>
                                <Label htmlFor="phoneNumber" className="sm:text-right">Number</Label>
                                <Input id="phoneNumber" className="sm:col-span-3" name="phoneNumber" value={input.phoneNumber}
                                    onChange={changeEventHandler} />
                            </div>
                            <div className='grid grid-cols-1 items-center gap-2 sm:grid-cols-4 sm:gap-4'>
                                <Label htmlFor="bio" className="sm:text-right">Bio</Label>
                                <Input id="bio" className="sm:col-span-3" name="bio" value={input.bio}
                                    onChange={changeEventHandler} />
                            </div>
                            <div className='grid grid-cols-1 items-center gap-2 sm:grid-cols-4 sm:gap-4'>
                                <Label htmlFor="skills" className="sm:text-right">Skills</Label>
                                <Input id="skills" className="sm:col-span-3" name="skills" value={input.skills}
                                    onChange={changeEventHandler} />
                            </div>
                            <div className='grid grid-cols-1 items-center gap-2 sm:grid-cols-4 sm:gap-4'>
                                <Label htmlFor="file" className="sm:text-right">Resume</Label>
                                <Input id="file" className="sm:col-span-3" name="file" type="file"
                                    accept='application/pdf' onChange={fileChangeHandler} 
                                     />
                            </div>
                        </div>
                        <DialogFooter>
                            {
                                loading ? <Button className="w-full my-4"><Loader2 className='mr-2 h-4 w-4 animate-spin' />Please wait </Button> :
                                    <Button type="submit" className="w-full bg-blue-600 my-4">Update</Button>
                            }
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default UpdateProfileDialog
