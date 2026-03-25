import React from 'react'

const Place_order = () => {
  return (
   <section className='max-w-4xl  mx-auto my-10 rounded-xl shadow-lg'>
    <div className=' mt-[30px] '>
        <div className='bg-[#3A82A4] rounded-t-xl'>
            <h1 className='pt-9 pl-9 text-2xl font-bold'>Schedule a Pickup</h1>
            <h2 className='pl-9 pb-5 pt-2'>Fill out the form below and we'll handle the rest.</h2>
        </div>
        <div className='bg-[#DEEDF4]'>

{/* #CONTACT INFORMATION */}

<div className="px-[50px] py-5">
    <h1 className="text-lg pb-5 font-semibold">Contact Information</h1>
    <div className="space-y-4">
        <div className="flex gap-4">    
            <div className="flex-1">
                <h3 className="pb-1">Full Name</h3>
                <input  type="text" placeholder="Enter Full Name" className="w-full h-[50px] bg-white p-2 text-sm rounded-md"/>
            </div>
            <div className="flex-1">
                <h3 className="pb-1">Phone Number</h3>
                <input  type="text" placeholder="1234567890" className="w-full h-[50px] bg-white p-2 text-sm rounded-md"/>
            </div>
        </div>
        <div>
            <h3 className="pb-1">Email Address</h3>
            <input type="text" placeholder="Your @gmail.com" className="w-full h-[50px] bg-white p-2 text-sm rounded-md"/>
        </div>
    </div>
</div>

{/* PICKUP ADDRESS */}

<div className="px-[50px] py-5">
    <h1 className="text-lg pb-8 font-semibold">Pickup Address</h1>

    <div className="space-y-4">

        <div>
            <h3 className="pb-1">Street Address</h3>
            <input type="text" placeholder="123 Main st, Apt 4B" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" />
        </div>

        <div className="flex gap-4">
            <div className="flex-1">
                <h3 className="pb-1">City</h3>
                <input type="text" placeholder="New  York" className="w-full h-[50px] bg-white p-2 text-sm rounded-md" />
            </div>
            <div className="flex-1">
                <h3 className="pb-1">Zip Code</h3>
                <input type="text" placeholder="10001" className="w-full h-[50px] bg-white p-2 text-sm rounded-md"/>
            </div>
        </div>
    </div>
</div>

{/* SERVICE DETAILS */}

<div className="px-[50px] py-5">
    <h1 className="text-lg pb-8 font-semibold">Service Details</h1>

    <div className="space-y-4">

        <div>
    <h3 className="pb-1">Select Service</h3>
<select className="w-full h-[50px] bg-white p-2 text-sm rounded-md">
    <option value="" disabled selected hidden>
        Choose option
    </option>
    <option value="web">Web Development</option>
    <option value="app">App Development</option>
    <option value="design">UI/UX Design</option>
</select>
        </div>

        <div className="flex gap-4">
            <div className="flex-1">
               
            <h3 className="pb-1">Select Date:</h3>
                <input type="date"   className="w-full h-[50px] bg-white p-2 text-sm rounded-md" />
            </div>
            <div className="flex-1">
                <h3 className="pb-1">Email Address</h3>
                <input type="text" placeholder="Your @gmail.com" className="w-full h-[50px] bg-white p-2 text-sm rounded-md"/>
            </div>
        </div>
    </div>
    <div className="flex justify-center my-[100px]">
    <button className="bg-[#3A82A4] rounded-md py-3 px-6 w-full text-white">
        Request Pickup
    </button>
</div>
</div>

        </div>
    </div>
</section>  
)
}

export default Place_order