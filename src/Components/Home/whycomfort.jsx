import React from "react";
import {
    CiDeliveryTruck,
} from "react-icons/ci";
import { BsLightning } from "react-icons/bs";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { MdOutlinePayments } from "react-icons/md";

const WhyComfort = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-5">

                <div className="text-center mb-12">
                    <h2 className="font-bold text-3xl md:text-4xl">
                        <span className="text-[#3A82A4]">Why </span>
                        <span className="text-black">Comfort Plus?</span>
                    </h2>

                    <p className="text-gray-600 mt-3">
                        We redefine laundry service with convenience and quality you can trust.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                        <CiDeliveryTruck className="text-[#3A82A4] text-4xl mb-4" />
                        <h4 className="font-semibold text-xl mb-3">
                            Doorstep Pickup & Delivery
                        </h4>
                        <p className="text-gray-600">
                            We come to you. Schedule a pickup from your home or office, and
                            we'll deliver your fresh clothes right back.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                        <BsLightning className="text-[#3A82A4] text-4xl mb-4" />
                        <h4 className="font-semibold text-xl mb-3">
                            Express & Normal Service
                        </h4>
                        <p className="text-gray-600">
                            Need it fast? Our express service gets your laundry done in 24
                            hours. Or choose normal service at standard rates.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                        <IoShieldCheckmarkOutline className="text-[#3A82A4] text-4xl mb-4" />
                        <h4 className="font-semibold text-xl mb-3">
                            Quality Fabric Care
                        </h4>
                        <p className="text-gray-600">
                            We use premium detergents and follow fabric care instructions to
                            keep your clothes looking their best.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
                        <MdOutlinePayments className="text-[#3A82A4] text-4xl mb-4" />
                        <h4 className="font-semibold text-xl mb-3">
                            Transparent Pricing
                        </h4>
                        <p className="text-gray-600">
                            No hidden charges. Know exactly what you'll pay before placing
                            your order.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default WhyComfort;