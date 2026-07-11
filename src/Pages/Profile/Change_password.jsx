import React, { useState } from 'react'
import { CiLock } from "react-icons/ci";
import { changePassword } from '../../api/profile';
import UserConfirmModal from "../../Components/ConfirmActionModal"

const Change_password = () => {
  const [formData, setFormData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleOpenConfirm = (e) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleConfirmChangePassword = async () => {
    try {
      setLoading(true);
      const res = await changePassword(formData);
      alert(res.data.message);

      setFormData({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });

      setShowConfirm(false);
    } catch (error) {
      alert(error.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className='h-[487px] w-[700px] mb-30 ml-50'>
        <h1 className="text-xl font-semibold mb-9">Current Password</h1>

        <form onSubmit={handleOpenConfirm}>
          <div className="mb-6">
            <label className="text-sm text-gray-600 p-3">Current Password</label>
            <div className="flex items-center border border-gray-200 mt-2 p-3 rounded-lg">
              <CiLock className="text-gray-500 mr-2" />
              <input
                type="password"
                name="current_password"
                value={formData.current_password}
                onChange={handleChange}
                className="w-full outline-none"
                placeholder="Current Password"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-sm text-gray-600 p-3">New Password</label>
            <div className="flex items-center border border-gray-200 mt-2 p-3 rounded-lg">
              <CiLock className="text-gray-500 mr-2" />
              <input
                type="password"
                name="new_password"
                value={formData.new_password}
                onChange={handleChange}
                className="w-full outline-none"
                placeholder="New Password"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-sm text-gray-600 p-3">Confirm Password</label>
            <div className="flex items-center border border-gray-200 mt-2 p-3 rounded-lg">
              <CiLock className="text-gray-500 mr-2" />
              <input
                type="password"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                className="w-full outline-none"
                placeholder="Confirm Password"
              />
            </div>

            <button
              type="submit"
              className='bg-[#3A82A4] px-5 py-3 text-white my-15 rounded-lg'
            >
              Change Password
            </button>
          </div>
        </form>
      </div>

      <UserConfirmModal
        isOpen={showConfirm}
        title="Change Password"
        message="Are you sure you want to change your password?"
        confirmText="Yes, Change"
        cancelText="Cancel"
        onConfirm={handleConfirmChangePassword}
        onCancel={() => setShowConfirm(false)}
        loading={loading}
      />
    </>
  );
};

export default Change_password;