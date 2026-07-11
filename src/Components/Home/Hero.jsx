import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { CiDeliveryTruck, CiClock2 } from "react-icons/ci";
import home from "../../assets/home.png";

const Hero = () => {
    const navigate = useNavigate();

    return (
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
                <img src={home} alt="Home" />

                <div className="flex justify-center space-x-10 mt-4">
                    <div className="flex items-center space-x-2">
                        <div className="bg-[#D2D5E873] rounded-full p-2 flex items-center justify-center">
                            <IoShieldCheckmarkOutline className="text-black h-4 w-4" />
                        </div>
                        <p>Quality Care</p>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="bg-[#D2D5E873] rounded-full p-2 flex items-center justify-center">
                            <CiDeliveryTruck className="text-black h-4 w-4" />
                        </div>
                        <p>Fast Delivery</p>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="bg-[#D2D5E873] rounded-full p-2 flex items-center justify-center">
                            <CiClock2 className="text-black h-4 w-4" />
                        </div>
                        <p>24h Express</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;