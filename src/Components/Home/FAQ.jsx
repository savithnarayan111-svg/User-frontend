import React, { useState } from "react";

const FAQ = () => {
    const [openIndexes, setOpenIndexes] = useState([]);

    const toggle = (index) => {
        if (openIndexes.includes(index)) {
            setOpenIndexes(openIndexes.filter((i) => i !== index));
        } else {
            setOpenIndexes([...openIndexes, index]);
        }
    };

    const data = [
        {
            q: "1. What laundry services do you offer?",
            a: "We provide Wash & Fold, Dry Cleaning, Steam Ironing, and Repair & Alterations services for everyday and premium garments.",
        },
        {
            q: "2. How long does the laundry service take?",
            a: "Most orders are completed within 24–48 hours depending on the selected service.",
        },
        {
            q: "3. Do you provide doorstep pickup and delivery?",
            a: "Yes. We offer convenient doorstep pickup and delivery at your preferred time.",
        },
        {
            q: "4. How are the laundry charges calculated?",
            a: "Charges depend on the type of service, garment quantity, and special cleaning requirements.",
        },
        {
            q: "5. Can I track my order?",
            a: "Yes. Once your order is placed, you can track its status from your account.",
        },
    ];

    return (
        <div className="py-16">
            <h2 className="text-[35px] py-10 ml-10 font-bold">
                FAQ
                <span className="text-[#3A82A4] font-normal pl-5">
                    (Frequently Asked Questions)
                </span>
            </h2>

            <div className="grid gap-3 mx-30">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className=" rounded-lg p-4"
                    >
                        {/* Question */}
                        <div
                            onClick={() => toggle(index)}
                            className="flex justify-between items-center cursor-pointer"
                        >
                            <p className="text-[20px] font-medium">
                                {item.q}
                            </p>

                            <span className="text-2xl">
                                {openIndexes.includes(index) ? "−" : "+"}
                            </span>
                        </div>

                        {/* Answer */}
                        <div
                            className={`overflow-hidden transition-all duration-300 ${openIndexes.includes(index)
                                ? "max-h-40 opacity-100 mt-3"
                                : "max-h-0 opacity-0"
                                }`}
                        >
                            <p className="text-gray-700 text-lg">
                                {item.a}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;