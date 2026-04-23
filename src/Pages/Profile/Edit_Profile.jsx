import React, { useEffect, useState } from 'react'
import profile_img from "../../assets/profile_img.png"
import api from '../../api/api'

const Edit_Profile = () => {

  const [profile, setProfile] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: ""
  })

  const [editing, setEditing] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("access")

    if(!token){
      console.log("No access token found")
      return
    }

    api.get("user/view_profile/",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    .then(res=>{
      setProfile({
        first_name: res.data.first_name || "",
        last_name: res.data.last_name || "",
        email: res.data.email || "",
        phone: res.data.phone || ""
      })
    })
    .catch(err=>{
      console.log("Profile fetch error:", err)
    })

  },[])

  // handle input change
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }

  // save data
const handleSave = (e) => {
  e.preventDefault()

  const token = localStorage.getItem("access")

  console.log("Sending data:", profile)

  api.post("user/update_profile/", profile, {
    headers:{
      Authorization:`Bearer ${token}`,
      "Content-Type": "application/json"
    }
  })
  .then((res)=>{
    console.log("Success:", res.data)
    setEditing(false)
    alert("Profile updated successfully")
  })
  .catch(err=>{
    console.log("Update error:", err.response?.data || err)
  })
}

  return (
    <form>
      <div className='h-[487px] w-[700px] mb-30 ml-50'>
        <img src={profile_img} alt="profile" className='pb-10'/>
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label>First Name</label>



  <input
  type="text"
  name="first_name"
  value={profile.first_name}
  onChange={handleChange}
  readOnly={!editing}
  className={`w-full mt-2 p-3 border ${
  editing ? "border-[#3A82A4]" : "border-gray-200"
  }`}
/>

          </div>
          <div>
  <label>Last Name</label>
  <input type="text" name="last_name" value={profile.last_name} onChange={handleChange}
  readOnly={!editing}  
  className={`w-full mt-2 p-3 border ${
  editing ? "border-[#3A82A4]" : "border-gray-200"
  }`}
/>
          </div>
        </div>
        <div className="mb-6">
  <label>Email</label>
  <input type="email" name="email" value={profile.email} onChange={handleChange} 
  readOnly={!editing}   
  className={`w-full mt-2 p-3 border ${
  editing ? "border-[#3A82A4]" : "border-gray-200"
  }`}
  />
        </div>

        <div className="mb-8">
  <label>Mobile</label>
  <input type="text" name="phone" value={profile.phone} onChange={handleChange}
  readOnly={!editing}  
  className={`w-full mt-2 p-3 border ${
  editing ? "border-[#3A82A4]" : "border-gray-200"
  }`}
/>
        </div>

        <div className='space-x-8 my-5'>
          <button type="button" onClick={() => setEditing(true)} className='bg-[#3A82A4] px-10 py-2 rounded-md text-white'>
            UPDATE
          </button>
          <button type="button" onClick={handleSave} className='bg-[#3A82A4] px-10 py-2 rounded-md text-white'>
            SAVE
          </button>
        </div>
      </div>
    </form>
  )
}

export default Edit_Profile