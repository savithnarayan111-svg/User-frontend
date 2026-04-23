import React from 'react'
import { CiLock } from "react-icons/ci";


const Change_password = () => {
  return (
   <>
    <div className='h-[487px] w-[700px] mb-30 ml-50'>
    <h1 className="text-xl font-semibold mb-9">Current Password </h1>
<form>
<div className="mb-6">
  <label className="text-sm text-gray-600 p-3">Current Password</label>
  <div className="flex items-center border border-gray-200 mt-2 p-3">
    <CiLock className="text-gray-500 mr-2" />
    <input type="password" className="w-full outline-none" placeholder="Current Password" />
  </div>
</div>
<div className="mb-6">
  <label className="text-sm text-gray-600 p-3">New Password</label>
  <div className="flex items-center border border-gray-200 mt-2 p-3">
    <CiLock className="text-gray-500 mr-2" />
    <input type="password" className="w-full outline-none" placeholder="New Password" />
  </div>
</div>
    
<div className="mb-6">
  <label className="text-sm text-gray-600 p-3">Confirm Password</label>
  <div className="flex items-center border border-gray-200 mt-2 p-3">
    <CiLock className="text-gray-500 mr-2" />
    <input type="password" className="w-full outline-none" placeholder="Confirm Password" />
  </div>
                
  <button className='bg-[#3A82A4] px-5 py-3 text-white my-15'>Change Password</button>
  </div>
       
  </form>
    </div>
   </>
  )
}

export default Change_password