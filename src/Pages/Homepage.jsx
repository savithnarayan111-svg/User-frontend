import React from "react";
import { Link } from "react-router-dom";
import Hero from "../Components/Home/Hero";
import WhyComfort from "../Components/Home/WhyComfort";
import ServicesSection from "../Components/Home/ServicesSection";
import HowItWorks from "../Components/Home/HowItWorks";
import Feesback from "../Components/Home/Feesback";
import FAQ from "../Components/Home/FAQ";
import useServices from "../hooks/useServices";
import call from "../assets/call.png";

function Home() {
  const { services, loading, error } = useServices();

  return (
    <>
      <Hero />
      <WhyComfort />

      {loading && (
        <p className="text-center py-10">Loading services...</p>
      )}

      {!loading && !error && (
        <ServicesSection services={services} />
      )}

      <HowItWorks />
      <Feesback />
      <FAQ />

      {error && (
        <p className="text-center text-red-500 py-10">
          {error}
        </p>
      )}


      <div className="text-center py-20">
        <h2 className="text-[35px]">
          Ready for Fresh, Clean Clothes?
        </h2>
        <p className="text-[#006A55] pt-3">
          Schedule your first pickup today and experience the convenience of
          <br />
          professional laundry care delivered to your door.
        </p>
        <div className="pt-5 flex gap-10 justify-center">
          <Link to="/place_order">
            <button className="bg-[#8AB3C6] px-10 py-2 text-white rounded-md">
              Schedule Your Pickup
            </button>
          </Link>

          <button className="px-10 py-2 text-[#3A82A4] rounded-md border border-[#3A82A4] flex items-center gap-2">
            <img src={call} alt="Call" />
            Call Us Now
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;