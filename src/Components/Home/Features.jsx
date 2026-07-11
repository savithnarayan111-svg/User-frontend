import React from "react";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { BsLightning } from "react-icons/bs";

const Features = () => {
    return (
        <section className="features">
            <h2 className="font-bold text-[30px]">
                <span className="text-[#3A82A4]">Why </span>
                <span className="text-black">Comfort Plus?</span>
            </h2>

            <p className="pb-10">
                We redefine laundry service with convenience and quality you can trust.
            </p>

            <div className="feature-grid">
                <div className="feature-card">
                    <CiDeliveryTruck className="h-5 w-5 mb-3" />
                    <h4>Doorstep Pickup & Delivery</h4>
                    <p>
                        We come to you. Schedule a pickup from your home or office,
                        and we'll deliver your fresh clothes right back.
                    </p>
                </div>

                <div className="feature-card">
                    <BsLightning className="h-5 w-5 mb-3" />
                    <h4>Express & Normal Service</h4>
                    <p>
                        Need it fast? Our express service gets your laundry done in
                        24 hours. Or choose normal for standard rates.
                    </p>
                </div>

                <div className="feature-card">
                    <IoShieldCheckmarkOutline className="h-5 w-5 mb-3" />
                    <h4>Quality Fabric Care</h4>
                    <p>
                        Your clothes are in safe hands. We use premium detergents and
                        follow care labels for perfect results every time.
                    </p>
                </div>

                <div className="feature-card">
                    <h4>Transparent Pricing</h4>
                    <p>
                        No hidden fees or surprises. See exactly what you'll pay
                        upfront with our simple, honest pricing structure.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Features;