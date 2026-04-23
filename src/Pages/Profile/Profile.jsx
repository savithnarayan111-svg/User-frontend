import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Profile = () => {
      const handleLogout = () => {
  // remove tokens
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");

  // redirect to login or home
  window.location.href = "/login"; // or "/"
};
  return (
    <div className="mx-auto max-w-7xl flex gap-10 ">

      {/* Sidebar */}
      <div className="grid grid-rows-5 gap-9 h-[301px] w-[237px] mt-50">

        <Link to="edit_profile">
          <div className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center">
            My Profile
          </div>
        </Link>

        <Link to="order_history">
          <div className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center">
            Order History
          </div>
        </Link>

        <Link to="saved_address">
          <div className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center">
            Saved Address
          </div>
        </Link>

        <Link to="Change_password">
          <div className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center">
            Change Password
          </div>
        </Link>

        <Link to="logout">
          <div className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center">
           <button onClick={handleLogout}>Logout</button> 
          </div>
        </Link>

      </div>

      {/* Right Side */}
      <div className="w-[700px] min-h-[450px] bg-gray-100 p-6">

        {/* Static Heading */}
        <h1 className="text-[30px] font-semibold text-center mb-20 mt-10">
          My Account
        </h1>

        {/* Dynamic Pages */}
        <Outlet />

      </div>

    </div>
  )
}

export default Profile