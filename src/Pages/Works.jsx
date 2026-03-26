import React from 'react'
import works from "../assets/works.png"
import clock from "../assets/clock.png"
import express from "../assets/express.png"


const Works = () => {
  return (
   <>
<section className='max-w-4xl mx-auto '>
  <h1 className='font-bold text-4xl pt-20 text-center'>How It Works</h1>
  <h5 className='mt-2  leading-relaxed text-sm text-center'>We've streamlined the laundry process to give you more free time. <br />Here is how simple it is.
  </h5>

  {/* image */}
  <div className='py-50'> 
    <img src={works} alt="" />
  </div>
</section>

 <div className='flex gap-15 justify-between justify-center py-20' >
     {/* normal wash */}
    <div className='border border-1 rounded-lg py-5 pr-30 pl-10'>
        <img src={clock} alt="" />
        <h2 className='font-bold py-2 pt-5'>Normal Service</h2>
        <p>Standard turnaround time of 48 hours. Perfect for <br /> your regular weekly laundry.</p>
        <p className='py-5'>Collected today, delivered day after tomorrow</p>
        <p>Best value pricing</p>
        <p className='py-5'>Available for all service types</p>
    </div>
         {/* express wash */}
    <div className='border border-1 rounded-lg py-5 pr-30 pl-10'>
        <img src={express} alt="" />
        <h2 className='font-bold py-2 pt-5'>Express Service</h2>
        <p>Quick turnaround in 24 hours. Ideal when you need <br /> your clothes back fast.</p>
        <p className='py-5 text-sm'>Collected today, delivered tomorrow</p>
        <p className='text-sm'>50% surcharge applies</p>
        <p className='py-5 text-sm'>Prioritized handling</p>
    </div>
    
 </div>

   </>
  )
}

export default Works