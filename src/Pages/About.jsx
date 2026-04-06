import React from 'react'
import about from "../assets/about.png"
import about1 from "../assets/about1.png"
import about2 from "../assets/about2.png"
import about3 from "../assets/about3.png"


const About = () => {
  return (
    <>
    <div className='relative'>
    <img src={about} className='w-full' />
    <div className='absolute inset-0 flex flex-col items-center justify-center'>
    <h1 className='text-[40px] font-semibold text-[#193C4C]'>About Comfort Plus</h1>
    <h4 className='text-white text-[20px]'>We are revolutionizing laundry day with technology, quality, and care.</h4>
    </div>
    </div>

<div className="flex gap-12 w-full px-16 py-12 mt-9">

 {/* FIRST SECTION  */}

  <div className="w-1/2">
    <p className='text-lg'>
      <span className="font-bold leading-loose">COMFORT PLUS  </span>   is India’s leading tech-driven
      laundry and dry-clean franchise brand, redefining how India does laundry.
      We provide doorstep pickup & delivery, eco-friendly cleaning, and
      steam-press ironing — all powered by automation, AI-tracking, and expert
      fabric-care specialists.
      <br /><br />
      With modern machines, eco-conscious detergents, and real-time order
      tracking, Laundrywala ensures spotless results, on-time delivery, and a
      premium experience for every customer. From everyday garments to premium
      fabrics, we deliver hygienic freshness and care beyond cleaning.
    </p>
  </div>

  {/* SECOND SECTION  */}

  <div className="grid grid-cols-2 gap-20 w-150 ml-15">

    <div className="bg-[#3A82A499] h-[140px] rounded-[15px] flex flex-col justify-center items-center">
      <h1 className="font-bold text-4xl">5K+</h1>
      <h4 className='text-xl '>Happy Customers</h4>
    </div>

    <div className="bg-[#3A82A499] h-[140px] rounded-[15px] flex flex-col justify-center items-center">
      <h1 className="font-bold text-4xl">100K+</h1>
      <h4 className='text-xl '>Loads Washed</h4>
    </div>

    <div className="bg-[#3A82A499] h-[140px] rounded-[15px] flex flex-col justify-center items-center">
      <h1 className="font-bold text-4xl">24H</h1>
      <h4 className='text-xl '>Turnaround</h4>
    </div>

    <div className="bg-[#3A82A499] h-[140px] rounded-[15px] flex flex-col justify-center items-center">
      <h1 className="font-bold text-4xl">100%</h1>
     <h4 className='text-xl '>Satisfaction</h4>
    </div>

  </div>



</div>
  {/* Our Mission & Values  */}
  <div className='my-15'>
<h1 className="text-center text-[35px] mb-12 mt-9">Our Mission & Values</h1>

<div className="grid grid-cols-3 gap-15 max-w-[1100px] mx-auto ">

  <div className="py-[16px]  rounded-xl shadow-2xl hover:shadow-2xl transition duration-300 bg-white">
    <img src={about1} alt="about1" className="mx-auto" />
    <h1 className="text-[25px] font-bold pb-9 pt-4 text-center">Our Mission</h1>
    <h4 className='px-9 pb-15 text-left mx-auto w-fit'>
      To provide the most convenient, <br />
      reliable, and high-quality laundry <br />
      service, freeing our customers to <br />
      focus on what matters most to <br />
       them.
    </h4>
  </div>

  <div className="py-[16px] px-[8px] rounded-xl shadow-2xl hover:shadow-2xl transition duration-300 bg-white">
    <img src={about2} alt="about2" className="mx-auto" />
    <h1 className="text-[25px] font-bold pb-9 pt-4 text-center">Customer First</h1>
    <h4 className='px-9 pb-15 text-left mx-auto w-fit'>
      We treat every garment with care as if it were our own. Your
      satisfaction is our top priority, and we go the extra mile to ensure it.
    </h4>
  </div>

  <div className="py-[16px] px-[8px] rounded-xl shadow-2xl hover:shadow-2xl transition duration-300 bg-white">
    <img src={about3} alt="about3" className="mx-auto" />
    <h1 className="text-[25px] font-bold pb-9 pt-4 text-center">Community</h1>
    <h4 className='px-9 pb-15 text-left mx-auto w-fit'>
      We are proud to be part of the local community, creating jobs and
      supporting local initiatives while keeping our neighborhood looking
      sharp.
    </h4>
  </div>
</div>
</div>

    </>
  )
}

export default About