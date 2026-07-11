import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user"); // if you store user details

    navigate("/login", { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl flex gap-10">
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

        <Link to="change_password">
          <div className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center">
            Change Password
          </div>
        </Link>

        <button
          onClick={handleLogout}
          className="h-[51px] bg-[#3A82A4] text-[13px] pl-9 text-white flex items-center text-left cursor-pointer"
        >
          Logout
        </button>

      </div>

      <div className="w-[700px] min-h-[450px] p-6">
        <h1 className="text-[30px] font-semibold text-center mb-20 mt-10">
          My Account
        </h1>

        <Outlet />
      </div>
    </div>
  );
};

export default Profile;