import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import useServices from "../hooks/useServices";

const Services = () => {
  const { services, loading, error } = useServices();
  return (
    <div className="container mx-auto">

      <div className="text-center my-[70px]">
        <h1 className="text-[35px] font-bold">Our Laundry Services</h1>

        <h4 className="text-[16px]">
          From everyday wear to delicate fabrics, we have a specialized
          cleaning process for everything in your closet.
        </h4>
      </div>

      {services.map((service, index) => {
        const isEven = index % 2 !== 0;

        return (
          <div
            key={service.id}
            className={`flex flex-col md:flex-row items-center mb-20 ${isEven ? "md:flex-row-reverse" : ""
              }`}
          >
            {/* Image */}
            <img
              src={service.photo}
              alt={service.service_type}
              className="w-[450px] h-[420px] object-cover rounded-lg"
            />

            {/* Content */}
            <div
              className={`mt-6 w-full md:mt-0 ${isEven ? "md:pr-9" : "md:pl-9"
                }`}
            >
              <h1 className="text-2xl font-bold">
                {service.service_type}
              </h1>

              <p className="py-3">
                {service.description}
              </p>

              <div className="bg-[#DFE6E9] rounded-lg p-5 width-full">
                <h3 className="text-[#3A82A4] pb-3 font-semibold">
                  What's Included:
                </h3>

                <ul className="list-disc list-inside space-y-2">
                  {service.features?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <p className="py-5"><span className="text-[#3A82A4] font-semibold">ideal for :</span> {service.ideal_for}</p>

              <Link to="/place_order">
                <button className="text-white bg-[#3A82A4] px-4 py-3 rounded-lg flex items-center gap-2">
                  Schedule Pickup
                  <FaArrowRightLong />
                </button>
              </Link>
            </div>
          </div>
        );
      })}

      <div className="w-full bg-[#DFE6E9] text-center my-9 py-5">
        <h1 className="font-bold text-3xl">
          Ready to Experience the Difference?
        </h1>

        <p className="text-[#3A82A4] text-lg py-4">
          Schedule your first pickup today and get 20% off your first
          order with code <strong>WELCOME20</strong>.
        </p>

        <Link to="/place_order">
          <button className="rounded-lg text-white bg-[#3A82A4] py-2 px-4">
            Book Now
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Services;