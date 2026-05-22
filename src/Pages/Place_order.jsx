import React from 'react'
import axios from 'axios'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'

const Place_order = () => {
    const navigate=useNavigate();
    const handleSubmit=async (e) => {
        e.preventDefault();

const formData = {
  name: e.target.name.value,
  phone: e.target.phone.value,
  email: e.target.email.value,
  street: e.target.street.value,
  city: e.target.city.value,
  zipcode: e.target.zipcode.value,
//   service: e.target.service.value,
//   size: e.target.size.value,
  date: e.target.date.value,
  time: e.target.time.value,
};

try {
    const res =await api.post("user/place_order/",formData);
    console.log(res.data);
    alert("Order Confirmed")
    navigate("/checkout")
    
}
catch(error){
    alert("failed")
}
    };

  return (
   <section className='max-w-4xl  mx-auto my-10 rounded-xl shadow-lg'>
    <div className=' mt-[30px] '>
        <div className='bg-[#3A82A4] rounded-t-xl'>
            <h1 className='pt-9 pl-9 text-2xl font-bold'>Schedule a Pickup</h1>
            <h2 className='pl-9 pb-5 pt-2'>Fill out the form below and we'll handle the rest.</h2>
        </div>
        <div className='bg-[#DEEDF4]'>

{/* #CONTACT INFORMATION */}

<form onSubmit={handleSubmit}>
<div className="px-[50px] py-5">
    <h1 className="text-lg pb-5 font-semibold">Contact Information</h1>
    <div className="space-y-4">
        <div className="flex gap-4">    
            <div className="flex-1">
                <h3 className="pb-1">Full Name</h3>
                <input  type="text" placeholder="Enter Full Name" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="name" required/>
            </div>
            <div className="flex-1">
                <h3 className="pb-1">Phone Number</h3>
                <input  type="text" placeholder="1234567890" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="phone"/>
            </div>
        </div>
        <div>
            <h3 className="pb-1">Email Address</h3>
            <input type="text" placeholder="Your @gmail.com" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="email"/>
        </div>
    </div>
</div>

{/* PICKUP ADDRESS */}

<div className="px-[50px] py-5">
    <h1 className="text-lg pb-8 font-semibold">Pickup Address</h1>

    <div className="space-y-4">

        <div>
            <h3 className="pb-1">Street Address</h3>
            <input type="text" placeholder="123 Main st, Apt 4B" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="street" />
        </div>

        <div className="flex gap-4">
            <div className="flex-1">
                <h3 className="pb-1">City</h3>
                <input type="text" placeholder="New  York" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="city"/>
            </div>
            <div className="flex-1">
                <h3 className="pb-1">Zip Code</h3>
                <input type="text" placeholder="10001" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="zipcode"/>
            </div>
        </div>
    </div>
</div>

{/* SERVICE DETAILS */}

<div className="px-[50px] py-5">
    {/* <h1 className="text-lg pb-8 font-semibold">Service Details</h1> */}

    <div className="space-y-4">

        {/* <div>
    <h3 className="pb-1">Select Service</h3>
<select defaultValue="" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="service">
    <option value=""  disabled  hidden >select a service..</option>
    <option value="wash">Wash & Fold</option>
    <option value="dry">Dry Cleaning</option>
    <option value="iron">Ironing Only</option>
    <option value="repair">Repair & Alterations</option>

</select>

        </div> */}
{/* <h3 className="font-bold">Select Size</h3> */}
{/* <div className='flex space-x-9'>
<label className="flex items-center gap-2 ">
  <input type="radio" name="size" value="small" />Small</label>

<label className="flex items-center gap-2 ">
  <input type="radio" name="size" value="large" />Large</label>
<label className="flex items-center gap-2 ">
  <input type="radio" name="size" value="others" />Others</label>
</div> */}
{/* <h3 className="font-bold">Service Type</h3>
<div className='flex space-x-9'>
<label className="flex items-center gap-2 ">
        <input type="radio" name="service_type" value="normal" />Normal</label>
<label className="flex items-center gap-2 ">
       <input type="radio" name="service_type" value="express" />Express</label>
</div> */}

        <div className="flex gap-4">
            <div className="flex-1">         
            <h3 className="pb-1">Select Date:</h3>
                <input type="date" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="date"/>
            </div>
            <div className="flex-1">
                <h3 className="pb-1">Time</h3>
    <select className="w-full h-[50px] bg-white p-2 text-sm rounded-md" name="time">
    <option value=""  disabled hidden >
    select a Time
    </option>
    <option value="morning">Morning (8am - 12pm)</option>
    <option value="afternoon">Afternoon(12am - 4pm)</option>
    <option value="evening">Evening (4pm - 8pm)</option>

</select>
          
            </div>
        </div>
    </div>

    {/* ✅ FIXED HERE (only change) */}
    <div className="flex justify-center mt-10">
        <button type="submit" className="bg-[#3A82A4] rounded-md py-3 px-6 w-full text-white">
          Request Pickup
        </button>
    </div>

</div>
</form>
        </div>
    </div>
</section>  
)
}

export default Place_order;