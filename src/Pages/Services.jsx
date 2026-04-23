import React from "react";
import { Link } from "react-router-dom";
import { view_services } from "../utils/comfort";
import { FaArrowRightLong } from "react-icons/fa6";



const Services = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center my-[70px]">
        <h1 className="text-[35px]">Our Laundry Services</h1>
        <h4 className="text-[16px]">From everyday wear to delicate fabrics, we have a specialized cleaning process<br />for everything in your closet.</h4>
      </div>

{/* CARD  */}

{view_services.map((p, index) => {
  const isEven = index % 2 !== 0;

  return (
    <div
      key={p.id}
      className={`flex flex-col md:flex-row items-center mb-30 ${
        isEven ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Image */}
      <img src={p.image} className="w-[450px] h-[420px] object-cover rounded-lg"/>

      {/* Content */}
      <div className={`mt-6 md:mt-0 ${isEven ? "md:pr-9" : "md:pl-9"}`}>
        <h1 className="text-[24px] font-bold">{p.title}</h1>

        <p className="py-3">{p.desc}</p>

        <div className="bg-[#DFE6E9] rounded-[10px] w-full max-w-[823px] p-5 space-y-1">
          <h3 className="text-[#3A82A4] py-3 font-bold">What's Included:</h3>

          {p.included.map((item, i) => (
            <p key={i}>✓ {item}</p>
          ))}
        </div>
        <p className="text-[#3A82A4] py-5">
          Ideal for: <span className="text-black">{p.ideal}</span>
        </p>

        <Link to="/place_order">

      <button className="text-white bg-[#3A82A4] px-4 py-3 rounded-[10px] flex items-center gap-2">
       Schedule Pickup
       <FaArrowRightLong />
      </button>
        </Link>
      </div>
    </div>
  );
})}
<div className="w-full bg-[#DFE6E9] text-center my-9 py-5">
  <h1 className="font-bold text-[30px] p-5">Ready to Experience the Difference?</h1>
  <p className="text-[#3A82A4] text-[18px] pb-4">Schedule your first pickup today and get 20% off your first order with code <br />
   <span className="font-bold b-9">WELCOME20.</span> </p>
 <Link to="/place_order"><button className="rounded-[10px] text-white bg-[#3A82A4] py-2 px-4">Book Now</button></Link> 
</div>
    </div>
  );
};

export default Services;