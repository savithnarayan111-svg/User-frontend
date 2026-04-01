import React from "react";
import "../styles/Home.css";
import home from "../assets/home.png"
import s1 from "../assets/s1.png"
import s2 from "../assets/s2.png"
import s3 from "../assets/s3.png"
import s4 from "../assets/s4.png"
import call from "../assets/call.png"
import {services} from "../utils/comfort.js"
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { BsLightning } from "react-icons/bs";
import { Link } from 'react-router-dom'
import { FaArrowRightLong } from "react-icons/fa6";








const Home = () => {
return(

  <div className=" mx-auto">
      <section className="hero">

        <div className="hero-text">
          <h1>
            Professional <span>Laundry Services</span> at Your Doorstep
          </h1>

          <p>
            Experience fast, reliable, and affordable laundry care.
            We pick up, clean, and deliver so you can focus on what matters most.
          </p>



{/* .primary-btn{
  background:;
  color:white;
  border:none;
  padding:12px 20px;
  border-radius:25px;
}

.secondary-btn{
  border:1px solid ;
  padding:12px 20px;
  border-radius:25px;
  background:white;
} */}


{/* .hero-buttons{
  margin-top:25px;
  display:flex;
  gap:15px;
} */}

          <div className="mt-15 space-x-8">
          <Link to="place_order" className="inline-flex items-center gap-2 bg-[#3b82a8] rounded-[25px] text-white px-6 py-3 text-xl">Schedule Pickup<FaArrowRightLong /></Link>
          <Link to="place_order" className=" rounded-[25px] border border-[#3b82a8] text-[#3b82a8] p-4 text-xl">View services</Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={home}/>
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

<div className="bg-[#F3F4F6] py-16">
    <h1 className="text-center">Our Services</h1>
  <p>Comprehensive care for your wardrobe.</p>
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
    {services.map((s) => (
      <div key={s.id} className="bg-[#E5E7EB] rounded-2xl  ">
        <img src={s3} className="w-full h-48 object-cover rounded-t-2xl"/>
        <div className="p-5">
          <h4 className="font-semibold text-lg mb-2">{s.title}</h4>
          <p className="text-sm text-gray-700 leading-relaxed">{s.description}</p>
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
    <div className="w-10 h-10 flex items-center justify-center rounded-full  text-[#3A82A4] bg-[#BACCD4] font-bold ">01
    </div>
    <h4 className="mt-3 font-semibold">Schedule Pickup</h4>
    <p className="text-sm text-gray-500 text-center">Book a slot via website or app.</p>
  </div>

  <div className="flex flex-col items-center relative z-10">
    <div className="w-10 h-10 flex items-center justify-center rounded-full  text-[#3A82A4] bg-[#BACCD4] font-bold">02
    </div>
    <h4 className="mt-3 font-semibold">We Clean</h4>
    <p className="text-sm text-gray-500 text-center">Expert washing, drying and folding.</p>
  </div>
  <div className="flex flex-col items-center relative z-10">
    <div className="w-10 h-10 flex items-center justify-center rounded-full  text-[#3A82A4] bg-[#BACCD4] font-bold">03
    </div>
    <h4 className="mt-3 font-semibold">We Deliver</h4>
    <p className="text-sm text-gray-500 text-center"> Fresh clothes delivered to your door.</p>
  </div>
</div>
</div>




      <div>

      <section className="trusted-section">

        <div className="trusted-left">
          <h2>Trusted by Thousands of Happy Customers</h2>
          <p>
            Don’t just take our word for it. Here's what our customers have to say.
          </p>

          <div className="trusted-card">
            <h4>Satisfaction Guaranteed</h4>
            <span>
              If you're not happy with our service, we'll re-clean your items for free.
            </span>
          </div>

          <div className="trusted-card active">
            <h4>Top Rated Quality</h4>
            <span>4.9/5 stars from over 2,000 reviews.</span>
          </div>
        </div>

        <div className="review-card">
          <div className="review-stars">★★★★★</div>

          <p className="review-text">
            Comfort Plus has been a game-changer for my busy schedule. The quality
            is exceptional and the convenience is unbeatable.
          </p>

          <div className="review-user">
            <img
              src="https://i.pravatar.cc/40"
              alt="user"
            />
            <div>
              <strong>Sarah Jenkins</strong>
              <p>Regular customer</p>
            </div>
          </div>
        </div>

      </section>


      <section className="faq-section">

        <h2>
          FAQ <span>(Frequently Asked Questions)</span>
        </h2>

        <div className="faq-item">
          <p>1. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>2. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>3. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>4. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

        <div className="faq-item">
          <p>5. What laundry services do you offer?</p>
          <span className="faq-plus">+</span>
        </div>

      </section>

<div className="text-center py-20">
        <h2 className="text-[35px]">Ready for Fresh, Clean Clothes?</h2>

        <p className="text-[#006A55] pt-3">Schedule your first pickup today and experience the convenience of <br />professional laundry care delivered to your door.
        </p>
<div className="pt-5 flex gap-10 justify-center">
  <button className="bg-[#8AB3C6] px-10 py-2 text-white rounded-md">Schedule Your Pickup</button>
<button className="px-10 py-2 text-[#3A82A4] rounded-md border border-[#3A82A4] flex items-center gap-2">
  <img src={call}/>Call Us Now</button>
</div>
</div>   
    </div>
    </div>
  );
};

export default Home;