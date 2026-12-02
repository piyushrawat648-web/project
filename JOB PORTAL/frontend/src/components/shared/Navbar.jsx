import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Avatar, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { LogOut, User2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'

const Navbar = () => {

  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true })
      dispatch(setUser(null))
      navigate("/")
    } catch (error) {
      console.log(error)
    }
  }
  return (

    <div className='bg-white'>
      <div className='flex items-center justify-between max-w-7xl h-16'>
        <div className='ml-10'>
          <h1 className='text-2xl font-bold'>Job<span className='text-[#f83002]'>Portal</span></h1>
        </div>
        <div className='flex items-center gap-12'>
          <ul className='flex font-medium items-center gap-5'>
            {
              user && user.role == 'recruiter' ? (
                <>
                  <li><Link to="/admin/companies">Companies</Link></li>
                  <li><Link to="/admin/jobs">Jobs</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/jobs">Jobs</Link></li>
                  <li><Link to="/browse">browse</Link></li>
                </>
              )
            }
          </ul>
          {!user ? (<div className='flex items-center gap-2'>
            <Link to="/login"><Button variant='outline'>LogIn</Button></Link>
            <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#5b30a6]">SignUp</Button></Link>
          </div>) : (
            <Popover >
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" ></AvatarImage>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div>
                  <div className='flex gap-4 space-y-2'>
                    <Avatar className="cursor-pointer">
                      <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" ></AvatarImage>
                    </Avatar>
                    <div>
                      <h4 className='font-medium'>{user?.fullName}</h4>
                      <p className='text-sm text-muted-foreground '>{user?.profile?.bio}</p>
                    </div>
                  </div>
                  <div className='flex flex-col my-2 text-gray-600'>
                    {
                      user && user.role == 'student' && (
                        <>
                          <div className='flex w-fit items-center gap-2 cursor-pointer'>
                            <User2 />
                            <Button variant='link'><Link to="/profile">View Profile</Link></Button>
                          </div>
                        </>
                      )
                    }
                    <div className='flex w-fit items-center gap-2 cursor-pointer'>
                      <LogOut />
                      <Button variant='link' onClick={logoutHandler}>LogOut</Button>
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}

        </div>
      </div>

    </div>
  )
}

export default Navbar
