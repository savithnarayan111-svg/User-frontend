import React from 'react'
import works from "../assets/works.png"
import normal from "../assets/normal.png"
import express from "../assets/express.png"
import  verify from "../assets/verify.png"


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
     
   <div className='border rounded-lg py-5 pr-30 pl-10'>
    <img src={normal} />
    <h2 className='font-bold py-2 pt-5'>Normal Service</h2>
    <div className='flex items-center gap-2'>
        <img src={verify} />
        <p>Standard turnaround time of 48 hours. Perfect for <br /> your regular weekly laundry.</p>
    </div>
    <div className='flex items-center gap-2 py-5'>
        <img src={verify} />
        <p className='text-sm'>Collected today, delivered day after tomorrow</p>
    </div>
    <div className='flex items-center gap-2'>
        <img src={verify} />
        <p className='text-sm'>Best value pricing</p>
    </div>
    <div className='flex items-center gap-2 py-5'>
        <img src={verify} />
        <p className='text-sm'>Available for all service types</p>
    </div>

</div>
         {/* express wash */}

   <div className='border rounded-lg py-5 pr-30 pl-10'>
    <img src={express} />
    <h2 className='font-bold py-2 pt-5'>Express Service</h2>
    <div className='flex items-center gap-2'>
        <img src={verify} />
        <p>Quick turnaround in 24 hours. Ideal when you need <br /> your clothes back fast.</p>
    </div>
    <div className='flex items-center gap-2 py-5'>
        <img src={verify} />
        <p className='text-sm'>Collected today, delivered tomorrow</p>
    </div>
    <div className='flex items-center gap-2'>
        <img src={verify} />
        <p className='text-sm'>50% surcharge applies</p>
    </div>
    <div className='flex items-center gap-2 py-5'>
        <img src={verify} />
        <p className='text-sm'>Prioritized handling</p>
    </div>

</div>
    
 </div>

   </>
  )
}

export default Works