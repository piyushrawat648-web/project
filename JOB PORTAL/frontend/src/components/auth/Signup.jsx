import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup} from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const Signup = () => {
    
  const [input,setInput]=useState({
    fullName:"",
    email:"",
    phoneNumber:"",
    password:"",
    role:"",
    file:""
  })
  const {loading}=useSelector(store=>store.auth)
    const navigate=useNavigate()
    const dispatch=useDispatch()
  const changeEventHandler=(e)=>{
    setInput({...input,[e.target.name]:e.target.value})
  }
  const changeFileHandler=(e)=>{
    setInput({...input,file:e.target.files?.[0]})
  }
  const submitHandler=async (e)=>{
     e.preventDefault()
     const formData = new FormData()
     formData.append("fullName",input.fullName)
     formData.append("email",input.email)
     formData.append("phoneNumber",input.phoneNumber)
     formData.append("password",input.password)
     formData.append("role",input.role)
     if(input.file){
        formData.append("file",input.file)
     }
     try {
        dispatch(setLoading(true))
        const res=await axios.post(`${USER_API_END_POINT}/register`,formData,{
            headers:{
                "Content-Type":"multipart/form-data"
            },
            withCredentials:true
        })
        if(res.data.success){
        navigate("/login")
        toast.success(res.data.message)
        }
     } catch (error) {
        console.log(error)
        toast.error(error.response.data.message)
     }
     finally{
        dispatch(setLoading(false))
     }
  }
  
    return (
        <div>
            <Navbar />
            <div className='mx-auto flex w-full max-w-7xl items-center justify-center px-4 sm:px-6'>
                <form onSubmit={submitHandler} className='my-6 w-full max-w-2xl rounded-md border border-gray-200 p-4 sm:my-10 sm:p-6'>
                    <h1 className='font-bold text-2xl mb-5 text-center'>SignUp</h1>
                    <div className='my-2'>
                        <Label>Full Name</Label>
                        <Input type="text" placeholder="Enter Full Name"
                        value={input.fullName} name="fullName" onChange={changeEventHandler} />
                    </div>
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input type="Email" placeholder="Enter Your Email"
                        value={input.email} name="email" onChange={changeEventHandler}  />
                    </div>
                    <div className='my-2'>
                        <Label>Phone Number</Label>
                        <Input type="text" placeholder="Enter Phone Number" 
                        value={input.phoneNumber} name="phoneNumber" onChange={changeEventHandler} />
                    </div>
                    <div className='my-2'>
                        <Label>Password</Label>
                        <Input type="password" placeholder="Enter Full Name" 
                        value={input.password} name="password" onChange={changeEventHandler} />
                    </div>
                    <div className='flex   flex-col flex-wrap'>
                        <RadioGroup className="flex items-start flex-col  my-2">
                            <div className="flex items-center gap-3">
                                <Input type="radio" name="role" value="student" className="cursor-pointer" 
                                checked={input.role=="student"}  onChange={changeEventHandler}
                                    />
                                <Label htmlFor="option-one">Student</Label>
                            </div>
                            <div className="flex items-center gap-3">
                                <Input type="radio" name="role" value="recruiter" className="cursor-pointer" 
                                checked={input.role=="recruiter"}  onChange={changeEventHandler}
                                />
                                <Label htmlFor="option-two">Recruiter</Label>
                            </div>
                        </RadioGroup>
                        <div className='flex gap-2'>
                            <Label>Profile</Label>
                            <Input accept="image/*" type="file" className="cursor-pointer" 
                               onChange={changeFileHandler}
                             />
                        </div>
                    </div>
                    {
                       loading ? <Button className="w-full my-4"><Loader2 className='mr-2 h-4 w-4 animate-spin'/>Please wait </Button>:
                          <Button type="submit" className="w-full bg-blue-600 my-4">SignUp</Button>
                    }
                    
                    <span className='text-sm'>Already have an account? <Link to="/login" className="text-blue-600">LogIn</Link></span>
                </form>
            </div>
        </div>
    )
}

export default Signup
