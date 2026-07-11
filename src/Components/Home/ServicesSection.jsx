import React from "react";
import { Link } from "react-router-dom";

const ServicesSection = ({ services }) => {
    return (
        <div className="py-16 mx-15">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h2 className="font-bold text-[30px]">
                        <span className="text-[#3A82A4]">Our </span>
                        <span className="text-black">Services</span>
                    </h2>

                    <p className="mt-2">
                        Comprehensive care for your wardrobe.
                    </p>
                </div>

                <Link to="/view_services">
                    <p className="cursor-pointer hover:text-cyan-500">
                        Explore All Services
                    </p>
                </Link>
            </div>

            <div className="max-w-8xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className="bg-[#E5E7EB] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <img
                            src={service.photo}
                            alt={service.service_type}
                            className="w-full h-48 object-cover rounded-t-2xl"
                        />

                        <div className="p-5">
                            <h4 className="font-semibold text-xl mb-2">
                                {service.service_type}
                            </h4>

                            <p className="text-md text-gray-700 pt-3 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ServicesSection; 