import React, { useEffect, useState } from 'react'
import profile_img from "../../assets/profile_img.png"
import api from '../../api/api'

const Edit_Profile = () => {

  const [profile, setProfile] = useState({
    first_name: "",
    // last_name: "",
    email: "",
    phone: ""
  })

  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")

  useEffect(() => {

    api.get("user/view_profile/")
      .then(res => {
        setProfile({
          first_name: res.data.first_name || "",
          // last_name: res.data.last_name || "",
          email: res.data.email || "",
          phone: res.data.phone || ""
        })
        setLoading(false)
      })
      .catch(err => {
        console.log("Profile fetch error:", err)
        setLoading(false)
      })

  }, [])


  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }


  // const handleSave = (e) => {
  //   e.preventDefault()

  //   api.put("user/update_profile/", profile)
  //     .then(() => {
  //       setEditing(false)
  //       alert("Profile updated successfully")
  //     })
  //     .catch(err => {
  //       console.log("Update error:", err.response?.data || err)
  //     })
  // }
  const handleSave = (e) => {
  e.preventDefault()

  api.post("user/update_profile/", profile)
    .then(() => {
      setEditing(false)
      setMessage("Profile updated successfully ✅")

      // auto hide after 3 sec
      setTimeout(() => setMessage(""), 3000)
    })
    .catch(err => {
      setMessage("Update failed ❌")
      console.log("Update error:", err.response?.data || err)
    })
}

  if (loading) return <p>Loading...</p>


  return (
    <>

    <form onSubmit={handleSave}>
  
      <div className='h-[487px] w-[700px] mb-30 ml-50'>
              {message && (
<p className="text-green-600 py-5 text-lg">{message}</p>
 )} 

        <img src={profile_img} alt="profile" className='pb-10'/>

        {/* <div className="grid grid-cols-2 gap-6 mb-6"> */}
          <div className="grid grid-cols-1 gap-6 mb-6">

          <div>
            <label>First Name</label>
            <input
              type="text"
              name="first_name"
              value={profile.first_name}
              onChange={handleChange}
              readOnly={!editing}
              className={`w-full mt-2 p-3 border ${
                editing ? "border-[#3A82A4]" : "border-gray-500"
              }`}
            />
          </div>

          {/* <div>
            <label>Last Name</label>
            <input
              type="text"
              name="last_name"
              value={profile.last_name}
              onChange={handleChange}
              readOnly={!editing}
              className={`w-full mt-2 p-3 border ${
                editing ? "border-[#3A82A4]" : "border-gray-200"
              }`}
            />
          </div> */}

        </div>

        <div className="mb-6">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            readOnly={!editing}
            className={`w-full mt-2 p-3 border ${
              editing ? "border-[#3A82A4]" : "border-gray-500"
            }`}
          />
        </div>

        <div className="mb-8">
          <label>Mobile</label>
          <input
            type="text"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            readOnly={!editing}
            className={`w-full mt-2 p-3 border ${
              editing ? "border-[#3A82A4]" : "border-gray-200"
            }`}
          />
        </div>

        <div className='space-x-8 my-5'>

          <button
            type="button"
            onClick={() => setEditing(true)}
            className='bg-[#3A82A4] px-10 py-2 rounded-md text-white'>
              UPDATE
          </button>

          <button
            type="submit"
            disabled={!editing}
            className={`px-10 py-2 rounded-md text-white 
              ${editing ? "bg-blue-500" : "bg-[#3A82A4] cursor-not-allowed"}
            `}>
            SAVE
          </button>

        </div>

      </div>
    </form>

    </>
  )
}

export default Edit_Profile