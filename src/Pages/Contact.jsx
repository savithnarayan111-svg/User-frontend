import React from 'react'
import contact from "../assets/contact.png"
import { IoCallOutline } from "react-icons/io5";
import { CiLocationOn,CiMail } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import axios from "axios";
import api from "../api/api.js"

const Contact = () => {
const handleSubmit = async (e) => {
  e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value
    };
  try {
    const res = await api.post("user/contact/", formData);
    console.log(res.data);
    alert("Message sent successfully!");
  } 
  catch (error) {
    console.error(error);
    alert("Error sending message");
  }
};


  return (
    <>
{/* image */}
<div className='relative'>
<img src={contact} className='w-full' />
<div className='absolute inset-0 flex flex-col items-center justify-center'>
<h1 className='text-2xl font-semibold'>Contact Us</h1>
<h4 className='text-[#3A82A4]'>
Have questions? We're here to help. Reach out to us anytime.
</h4>
</div>
</div>

{/* CONTAINER */}

<div className='flex gap-8 justify-between p-15'>

{/* GET IN TOUCH */}

<div className='bg-white w-1/2 h-1/2 rounded-xl shadow-xl p-15'>
<h1 className='pb-15 text-2xl font-semibold'>Get in Touch</h1>

<div className="space-y-13">

<div className="flex items-center gap-4">
<div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
<CiLocationOn />
</div>
<div>
<h2 className="font-bold text-lg">Visit Us</h2>
<p className="text-[#4D4D4D]">123 Laundry Lane</p>
<p className="text-[#4D4D4D]">Clean City, ST 12345</p>
</div>
</div>

<div className="flex items-center gap-4">
<div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
<IoCallOutline />
</div>
<div>
<h2 className="font-bold text-lg">Call Us</h2>
<p className="text-[#4D4D4D]">(555) 123-4567</p>
<p className="text-[#4D4D4D]">Mon-Sat 8am-8pm</p>
</div>
</div>

<div className="flex items-center gap-4">
<div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
<CiMail />
</div>
<div>
<h2 className="font-bold text-lg">Email Us</h2>
<p className="text-[#4D4D4D]">info@comfortpluslaundry.com</p>
<p className="text-[#4D4D4D]">We reply within 24 hours</p>
</div>
</div>

<div className="flex items-center gap-4">
<div className="bg-[#3A82A4] p-5 rounded-full text-white text-xl">
<IoMdTime />
</div>
<div>
<h2 className="font-bold text-lg">Business Hours</h2>
<p className="text-gray-600">Monday - Saturday: 8:00 AM - 8:00 PM</p>
<p className="text-gray-600">Sunday: Closed</p>
</div>
</div>

</div>
</div>

{/* CONTACT FORM */}

<form 
onSubmit={handleSubmit}
className='bg-white w-1/2 h-1/2 rounded-xl shadow-xl p-15'
>

<h1 className='pb-15 text-2xl font-semibold'>Send us a Message</h1>

<div className="flex gap-4">

<div className="flex-1">
<h3 className="pb-1">Name</h3>
<input
name="name"
type="text"
placeholder="Your Name"
className="w-full h-[50px] bg-gray-200 p-2 text-sm rounded-md"
/>
</div>

<div className="flex-1">
<h3 className="pb-1">Email</h3>
<input
name="email"
type="email"
placeholder="Your@gmail.com"
className="w-full h-[50px] p-2 text-sm rounded-md bg-gray-200"
/>
</div>

</div>

<h3 className="pb-1">Subject</h3>
<input
name="subject"
type="text"
placeholder='How can we help?'
className="w-full h-[50px] p-2 text-sm rounded-md bg-gray-200"
/>

<div className="mt-4">
<h3 className="pb-1">Message</h3>
<textarea
name="message"
placeholder="Type your message here..."
className="w-full h-[120px] bg-gray-200 p-2 text-sm rounded-md"
></textarea>
</div>

<div className='pb-15 pt-5'>
<button
type="submit"
className='bg-[#3A82A4] text-white w-full py-4 rounded-md'
>
Send Message
</button>
</div>

</form>

</div>

<div className='w-full bg-cyan-500 h-70'></div>

</>
)
}

export default Contact;