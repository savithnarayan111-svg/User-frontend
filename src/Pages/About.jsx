import React from 'react'
import mainabout from "../assets/mainabout.png"
import about1 from "../assets/about1.png"
import about2 from "../assets/about2.png"
import about3 from "../assets/about3.png"

const About = () => {
  return (
    <div className="bg-gray-100">

      {/* Banner */}
      <div className="relative">
        <img src={mainabout} alt="" className="w-full h-[283px] object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <h1 className="text-[30px] font-semibold text-gray-800">
            About Comfort Plus
          </h1>
          <p className="text-white">
            We are revolutionizing laundry day with technology, quality, and care.
          </p>
        </div>
      </div>

      {/* About Section */}
      <div className=" mx-20 py-[60px] grid grid-cols-2 gap-[40px]">

        <div className='mt-5'>
          <p className="mb-6 text-[20px]">
            <span className="font-semibold leading-loosed text-[20px]">COMFORT PLUS</span>      is India’s leading tech-driven laundry
            and dry-clean franchise brand, redefining how India does laundry.
            We provide doorstep pickup & delivery, eco-friendly cleaning,
            and steam-press ironing — all powered by automation, AI-tracking,
            and expert fabric-care specialists.
          </p>

          <p className='text-[20px]'>
            With modern machines, eco-conscious detergents, and real-time
            order tracking, Laundrywala ensures spotless results, on-time
            delivery, and a premium experience for every customer.
          </p>
        </div>
      
{/* About page  */}
        <div className="grid grid-cols-2 gap-[25px]">

          <div className="bg-[#7ea7b9] rounded-xl py-[25px] text-center">
            <h3 className="text-[22px] font-semibold">5K+</h3>
            <p>Happy Customers</p>
          </div>

          <div className="bg-[#7ea7b9] rounded-xl py-[25px] text-center">
            <h3 className="text-[22px] font-semibold">100K+</h3>
            <p>Loads Washed</p>
          </div>

          <div className="bg-[#7ea7b9] rounded-xl py-[25px] text-center">
            <h3 className="text-[22px] font-semibold">24H</h3>
            <p>Turnaround</p>
          </div>

          <div className="bg-[#7ea7b9] rounded-xl py-[25px] text-center">
            <h3 className="text-[22px] font-semibold">100%</h3>
            <p>Satisfaction</p>
          </div>

        </div>
      </div>

      {/* Mission Section */}

<div className="mx-20 pb-[70px]">

  <h2 className="text-center text-[35px] font-semibold pb-[60px] pt-[80px]">
    Our Mission & Values
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">

    <div className="bg-white rounded-xl shadow-md px-11 py-8 text-center h-[396px]">
      <img src={about1} alt="" className="mx-auto mb-4 w-[45px]" />
      <h3 className="font-semibold text-[25px] pt-4 pb-10">Our Mission</h3>
      <p className="text-[20px] leading-relaxed text-left">
        To provide the most convenient, reliable, and high-quality laundry
        service, freeing our customers to focus on what matters most to them.
      </p>
    </div>

    <div className="bg-white rounded-xl shadow-md px-11 py-8 text-center h-[396px]">
      <img src={about2} alt="" className="mx-auto mb-4 w-[45px]" />
      <h3 className="font-semibold text-[25px] pt-4 pb-10">Customer First</h3>
      <p className="text-[20px] leading-relaxed text-left">
        We treat every garment with care as if it were our own.
        Your satisfaction is our top priority, and we go the extra
        mile to ensure it.
      </p>
    </div>

    <div className="bg-white rounded-xl shadow-md px-11 py-8 text-center h-[396px]">
      <img src={about3} alt="" className="mx-auto mb-4 w-[45px]" />
      <h3 className="font-semibold text-[25px] pt-4 pb-10">Community</h3>
      <p className="text-[19px]  text-left leading-relaxed">
        We are proud to be part of the local community, creating jobs
        and supporting local initiatives while keeping our neighborhood
        looking sharp.
      </p>
    </div>

  </div>

</div>

    </div>
  )
}

export default About