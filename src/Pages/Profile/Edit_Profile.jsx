import React from 'react'
import profile_img from "../../assets/profile_img.png"
import UserConfirmModal from "../../Components/ConfirmActionModal"
import useProfile from "../../hooks/useProfile"

const Edit_Profile = () => {
  const {
    profile,
    editing,
    setEditing,
    loading,
    message,
    showConfirm,
    saving,
    handleChange,
    handleSaveClick,
    confirmSave,
    setShowConfirm,
  } = useProfile();

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <form onSubmit={handleSaveClick}>
        <div className='h-[487px] w-[700px] mb-30 ml-50'>
          {message && (
            <p className="text-green-600 py-5 text-lg">{message}</p>
          )}

          <img src={profile_img} alt="profile" className='pb-10' />

          <div className="grid grid-cols-1 gap-6 mb-6">
            <div>
              <label>First Name</label>
              <input
                type="text"
                name="first_name"
                value={profile.first_name}
                onChange={handleChange}
                readOnly={!editing}
                className={`w-full mt-2 p-3 border ${editing
                    ? "border-white shadow-lg rounded-md"
                    : "border-gray-200 rounded-lg"
                  }`}
              />
            </div>
          </div>

          <div className="mb-6">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              readOnly={!editing}
              className={`w-full mt-2 p-3 border ${editing
                  ? "border-white shadow-lg rounded-md"
                  : "border-gray-200 rounded-lg"
                }`}
            />
          </div>

          <div className="mb-8">
            <label>Mobile</label>
            <input
              type="text"
              name="phone"
              maxLength={10}
              value={profile.phone}
              onChange={handleChange}
              readOnly={!editing}
              className={`w-full mt-2 p-3 border ${editing
                  ? "border-white shadow-lg rounded-md"
                  : "border-gray-200 rounded-lg"
                }`}
            />
          </div>

          <div className='space-x-8 my-5'>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className='bg-[#3A82A4] px-10 py-2 rounded-md text-white'
            >
              UPDATE
            </button>

            <button
              type="submit"
              disabled={!editing}
              className={`px-10 py-2 rounded-md text-white 
                ${editing ? "bg-blue-500" : "bg-[#3A82A4] cursor-not-allowed"}
              `}
            >
              SAVE
            </button>
          </div>
        </div>
      </form>

      <UserConfirmModal
        isOpen={showConfirm}
        title="Update Profile"
        message="Are you sure you want to save these profile changes?"
        confirmText="Yes, Save"
        cancelText="Cancel"
        onConfirm={confirmSave}
        onCancel={() => setShowConfirm(false)}
        loading={saving}
      />
    </>
  )
}

export default Edit_Profile;