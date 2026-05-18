import React, { useState } from "react";
import "../Styles/Home.css";
import home from "../assets/home.png"
import s3 from "../assets/s3.png"
import call from "../assets/call.png"
import satisfaction from "../assets/satisfaction.png"
import quality from "../assets/quality.png"
import {services} from "../utils/comfort.js"
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { BsLightning } from "react-icons/bs";
import { Link } from 'react-router-dom'
import { FaArrowRightLong } from "react-icons/fa6"
import { useNavigate } from "react-router-dom";
import { CiClock2 } from "react-icons/ci";

const Home = () => {
    const [openIndexes, setOpenIndexes] = useState([]);

const toggle = (index) => {
  if (openIndexes.includes(index)) {
    // close if already open
    setOpenIndexes(openIndexes.filter((i) => i !== index));
  } else {
    // open without closing others
    setOpenIndexes([...openIndexes, index]);
  }
};
  const data = [
    { q: "1. What laundry services do you offer?", a: "We provide wash & Fold,Dry Cleaning,Steam Ironing, and Repair & Alterations services for everyday and premium garments." },
    { q: "2. What laundry services do you offer?", a: "We provide wash & Fold,Dry Cleaning,Steam Ironing, and Repair & Alterations services for everyday and premium garments." },
    { q: "3. What laundry services do you offer?", a: "We provide wash & Fold,Dry Cleaning,Steam Ironing, and Repair & Alterations services for everyday and premium garments." },
    { q: "4. What laundry services do you offer?", a: "We provide wash & Fold,Dry Cleaning,Steam Ironing, and Repair & Alterations services for everyday and premium garments." },
    { q: "5. What laundry services do you offer?", a: "We provide wash & Fold,Dry Cleaning,Steam Ironing, and Repair & Alterations services for everyday and premium garments." }
  ];
  const navigate = useNavigate();
return(

  <div className=" mx-auto">
      <section className="hero">

        <div className="hero-text">
          <h1>
            Professional <span>Laundry Services</span> at Your Doorstep
          </h1>

          <p className="text-[18px]">
            Experience fast, reliable, and affordable laundry care.
            We pick up, clean, and deliver so you can focus on what matters most.
          </p>
           
<div className="mt-16 flex gap-8">

  <button
    onClick={() => navigate("/place_order")}
    className="inline-flex items-center gap-2 bg-[#3b82a8] rounded-[25px] text-white px-6 py-3 text-xl transition-all duration-300 hover:bg-[#2f6f8d] hover:scale-105"
  >
    Schedule Pickup
    <FaArrowRightLong />
  </button>

  <button
    onClick={() => navigate("/view_services")}
    className="inline-flex items-center gap-2 border border-[#3b82a8] text-[#3b82a8] rounded-[25px] px-6 py-3 text-xl transition-all duration-300 hover:bg-[#3b82a8] hover:text-white hover:scale-105"
  >
    View Services
    <FaArrowRightLong />
  </button>
</div>
</div>

<div>
  <img src={home} />

  <div className="flex justify-center space-x-10 mt-4">

    {/* Item 1 */}
    <div className="flex items-center space-x-2">
      <div className="bg-[#D2D5E873] rounded-full p-2 flex items-center justify-center">
        <IoShieldCheckmarkOutline className="text-black h-4 w-4" />
      </div>
      <p>Quality Care</p>
    </div>
    {/* Item 2 */}
    <div className="flex items-center space-x-2">
      <div className="bg-[#D2D5E873] rounded-full p-2 flex items-center justify-center">
        <CiDeliveryTruck className="text-black h-4 w-4" />
      </div>
      <p>Fast Delivery</p>
    </div>
    {/* Item 3 */}
    <div className="flex items-center space-x-2">
      <div className="bg-[#D2D5E873] rounded-full p-2 flex items-center justify-center">
        <CiClock2 className="text-black h-4 w-4" />
      </div>
      <p>24h Express</p>
    </div>
  </div>
</div>

      </section>


      <section className="features">

        <h2 className="font-bold text-[30px]"><span className="text-[#3A82A4]">Why </span><span className="text-black">Comfort Plus?</span></h2>
        <p className="pb-10">We redefine laundry service with convenience and quality you can trust.</p>

        <div className="feature-grid">

          <div className="feature-card">
           <CiDeliveryTruck className="h-5 w-5 mb-3"  />
            <h4>Doorstep Pickup & Delivery</h4>
            <p>We come to you. Schedule a pickup from your home or office, and we'll deliver your fresh clothes right back.</p>
          </div>

          <div className="feature-card">
            <BsLightning className="h-5 w-5 mb-3" />
            <h4>Express & Normal Service</h4>
            <p>Need it fast? Our express service gets your laundry done in 24 hours. Or choose normal for standard rates.</p>
          </div>

          <div className="feature-card">
            <IoShieldCheckmarkOutline className="h-5 w-5 mb-3" />
            <h4>Quality Fabric Care</h4>
            <p>Your clothes are in safe hands. We use premium detergents and follow care labels for perfect results every time.</p>
          </div>

          <div className="feature-card">
            <h4>Transparent Pricing</h4>
            <p>No hidden fees or surprises. See exactly what you'll pay upfront with our simple, honest pricing structure.</p>
          </div>

        </div>
      </section>


{/* OUR SERVICES */}

<div className="bg-[#F3F4F6] py-16 mx-15">
      <h2 className="font-bold text-[30px]"><span className="text-[#3A82A4] py-5">Our </span><span className="text-black">Services</span></h2>
  <p className="pb-15">Comprehensive care for your wardrobe.</p>
  <div className="max-w-8xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15">
    {services.map((s) => (
      <div key={s.id} className="bg-[#E5E7EB] rounded-2xl  ">
        <img src={s.image} className="w-full h-48 object-cover rounded-t-2xl"/>
        <div className="p-5">
          <h4 className="font-semibold text-xl mb-2">{s.title}</h4>
          <p className="text-lg text-gray-700 leading-relaxed">{s.description}</p>
        </div>
      </div>
    ))}
  </div>

</div>

{/* HOW IT WORKS */}

   <div className="my-30 ">
<h2 className="text-2xl font-bold text-center">How It Works</h2>
<p className="text-center text-sm pb-20"> Clean laundry in 3 simple steps.</p>

<div className="relative flex justify-between items-center max-w-4xl mx-auto">

  <div className="absolute top-5 left-1/8 right-1/8  h-[2px] bg-gray-300 z-0"></div>

  <div className="flex flex-col items-center relative z-10">
    <div className="w-10 h-10 flex items-center justify-center rounded-full  text-[#3A82A4] bg-[#BACCD4] font-bold
    transition-transform duration-300 hover:scale-110 ">01
    </div>
    <h4 className="mt-3 font-semibold">Schedule Pickup</h4>
    <p className="text-sm text-gray-500 text-center">Book a slot via website or app.</p>
  </div>

  <div className="flex flex-col items-center relative z-10">
<div className="w-10 h-10 flex items-center justify-center rounded-full 
text-[#3A82A4] bg-[#BACCD4] font-bold 
transition-transform duration-300 hover:scale-110"> 02
    </div>
    <h4 className="mt-3 font-semibold">We Clean</h4>
    <p className="text-sm text-gray-500 text-center">Expert washing, drying and folding.</p>
  </div>
  <div className="flex flex-col items-center relative z-10">
    <div className="w-10 h-10 flex items-center justify-center rounded-full  text-[#3A82A4] bg-[#BACCD4] font-bold
    transition-transform duration-300 hover:scale-110">03
    </div>
    <h4 className="mt-3 font-semibold">We Deliver</h4>
    <p className="text-sm text-gray-500 text-center"> Fresh clothes delivered to your door.</p>
  </div>
</div>
</div>
      <div className="flex bg-[#BACCD4] p-15 justify-between">
        <div>
          <h2 className="text-[35px] font-bold"> <span className="text-[#61D2A4] ">Trusted </span>by Thousands <br /> of Happy Customers</h2>
          <p className="pt-3 pb-6">Don't just take our word for it. Here's what our customers have to say.</p>
<div className="space-y-5">

  {/* Card 1 */}

<div className="bg-[#86BBD3] rounded-[10px] w-[544px] h-[127px] p-5 flex items-center gap-4 border border-transparent hover:border-3 hover:border-[#3A82A4] transition-border duration-300">

    <img src={satisfaction} alt="" className="w-12 h-12" />

    <div>
      <h4 className="text-[20px] text-white">Satisfaction Guaranteed</h4>
      <span className="text-white">
        If you're not happy with our service, we'll re-clean your <br /> items for free.
      </span>
    </div>

  </div>

  {/* Card 2 */}
<div className="bg-[#86BBD3] rounded-[10px] w-[544px] h-[127px] p-5 flex items-center gap-4 border border-transparent hover:border-3 hover:border-[#3A82A4] transition-border duration-300">
    
    <img src={quality} alt="" className="w-12 h-12 " />

    <div>
      <h4 className="text-[20px] text-white">Top Rated Quality</h4>
      <span className="text-white">4.9/5 stars from over 2,000 reviews.</span>
    </div>

  </div>

</div>
        </div>

{/* review  */}

        <div className="w-[600px] h-[367px] bg-white rounded-[20px] px-15 pt-9">
          <div className="text-yellow-500 text-[50px]">★★★★★</div>

          <p className="text-[20px] pb-9">
            Comfort Plus has been a game-changer for my busy schedule. The quality
            is exceptional and the convenience is unbeatable.
          </p>
          <div className="">
            <img
              src="https://i.pravatar.cc/40"
              alt="user"
            />
            <div>
              <p className="font-bold text-[26px]">Sarah jenkins</p>
              <p className="text-gray-500">Regular customer</p>
            </div>
          </div>
        </div>

    
</div>

{/* FAQ  */}

      <div className="">

<h2 className="text-[35px] py-10 ml-10 font-bold  items-center gap-3">
  FAQ
  <span className="text-[#3A82A4] font-normal text-[35px] pl-5">
    (Frequently Asked Questions)
  </span>
</h2>
 <div className="grid gap-3 mx-30 ">

      {data.map((item, index) => (
        <div key={index} className=" p-3 rounded cursor-pointer">

          {/* Question */}
          <div
            onClick={() => toggle(index)}
            className="flex justify-between items-center"
          >
            <p className="text-[20px]">{item.q}</p>
            <span>
              {openIndexes.includes(index)? " +" : "+"}
            </span>
          </div>

          {/* Answer */}
<div
  className={`overflow-hidden transition-all duration-300 ease-in-out ${
    openIndexes.includes(index)
      ? "max-h-40 opacity-100 mt-2"
      : "max-h-0 opacity-0"
  }`}
>
  <p className="text-black text-[20px]">{item.a}</p>
</div>

        </div>
      ))}

    </div>
 </div>
      

<div className="text-center py-20">
        <h2 className="text-[35px]">Ready for Fresh, Clean Clothes?</h2>

        <p className="text-[#006A55] pt-3">Schedule your first pickup today and experience the convenience of <br />professional laundry care delivered to your door.
        </p>
<div className="pt-5 flex gap-10 justify-center">
 <Link to="/place_order"> <button className="bg-[#8AB3C6] px-10 py-2 text-white rounded-md">Schedule Your Pickup</button> </Link>
<button className="px-10 py-2 text-[#3A82A4] rounded-md border border-[#3A82A4] flex items-center gap-2">
  <img src={call}/>Call Us Now</button>
</div>
</div>   
    </div>
   
   
  );
};

export default Home;