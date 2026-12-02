import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import CompaniesTable from './CompaniesTable'
import { useNavigate } from 'react-router-dom'
import useGetCompanies from '@/hooks/useGetAllCompany'
import { useDispatch } from 'react-redux'
import { setSearchCompanyByText } from '@/redux/companySlice'

const Companies = () => {
  useGetCompanies()
  const [input,setInput]=useState("")
  const navigate=useNavigate()
  const dispatch=useDispatch()

  useEffect(()=>{
    dispatch(setSearchCompanyByText(input))
  },[input])
  return (
    <div>
      <Navbar />
      <div className='mx-auto my-6 max-w-6xl px-4 sm:my-10 sm:px-6 lg:px-8'>
        <div className='my-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <Input className="w-full sm:max-w-xs" placeholder="Filter by name" onChange={(e)=>setInput(e.target.value)} />
          <Button className="w-full bg-black text-white sm:w-auto" onClick={()=>navigate("/admin/companies/create")}>New Company</Button>
        </div>
        <CompaniesTable />
      </div>
    </div>
  )
}

export default Companies
