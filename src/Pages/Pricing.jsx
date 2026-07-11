import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CiCircleAlert } from "react-icons/ci";


const Pricing = () => {
  const prices = [
    { id: 1, item: "Shirt", iron: "$3.50", dry: "$7.50" },
    { id: 2, item: "Pants", iron: "$4.00", dry: "$8.00" },
    { id: 3, item: "T-shirt", iron: "$2.50", dry: "$6.00" },
    { id: 4, item: "Jacket", iron: "$5.00", dry: "$10.00" },
    { id: 5, item: "Bedsheet", iron: "$6.00", dry: "$12.00" },
    { id: 6, item: "Curtains", iron: "$7.00", dry: "$14.00" },
    { id: 7, item: "Blanket", iron: "$8.00", dry: "$16.00" }
  ];
  const [tab, setTab] = useState("wash");

  return (
    <>
      <div className="m-9">
        <div className="text-center pt-12">
          <h1 className="text-[35px] font-semibold">
            Simple & Transparent Pricing
          </h1>
          <p className="text-[16px] text-gray-500">
            No hidden fees. Pay only for what you clean.
          </p>

          {/* Toggle */}


          <div className="py-20">
            <div className="bg-gray-200 p-1 rounded-full flex w-full max-w-md mx-auto">

              <button
                onClick={() => setTab("wash")}
                className={`flex-1 text-center px-5 py-2 rounded-full transition-all duration-200 ${tab === "wash"
                  ? "bg-white shadow text-gray-800"
                  : "text-gray-500"
                  }`}
              >
                Wash & Fold
              </button>

              <button
                onClick={() => setTab("items")}
                className={`flex-1 text-center px-5 py-2 rounded-full transition-all duration-200 ${tab === "items"
                  ? "bg-white shadow text-gray-800"
                  : "text-gray-500"
                  }`}
              >
                Individual Items
              </button>

            </div>
          </div>

        </div>

        {tab === "wash" ? (

          <div className="bg-white shadow-lg rounded-xl overflow-hidden w-[1200px] h-[750px] mx-auto">

            <div className="bg-[#E4F0EB] text-center py-9">
              <h2 className="font-bold text-[30px]">
                Wash & Fold (Per Bag)
              </h2>
              <p className="text-gray-600">
                Best for everyday clothes like t-shirts, jeans, socks, and underwear.
              </p>
            </div>

            <div className="grid grid-cols-2 divide-x text-center items-center">
              <div className="py-30">
                <h3 className="font-bold text-[30px]">Small Bag</h3>
                <p className="text-[16px] text-gray-500">Up to 8kg</p>
                <p className="text-2xl font-bold text-[#006A55] mt-2">$19.99</p>
                <p className="text-[#4A4A4A]">Min. order value applies</p>
              </div>

              <div>
                <h3 className="font-bold text-[30px]">Large Bag</h3>
                <p className="text-[16px] text-gray-500">Up to 12kg</p>
                <p className="text-2xl font-bold text-[#006A55] mt-2">$34.99</p>
                <p className="text-[#4A4A4A] text-[16px]">Best value for families</p>
              </div>
            </div>

            {/* DOWN CARD  */}

            <div className="border-t px-20 py-6 ">
              <h4 className="text-[25px] mb-4 font-bold">What's included:</h4>

              <div className="grid md:grid-cols-2 gap-4 text-sm px-4 py-5">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-lg text-gray-600">Color sorting</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-lg text-gray-600">Premium detergent</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-lg text-gray-600">Tumble dry</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-lg text-gray-600">Neat folding</span>
                </div>
              </div>
            </div>

          </div>

          // MIDDLE CARD CHANGES 

        ) : (
          <>
            <div className="bg-white border-2 border-[#006A55] rounded-xl overflow-hidden shadow-sm w-[1200px] h-[750px] mx-auto">
              <h1 className="py-15 px-9 text-[25px] font-bold">Dry Cleaning & Ironing</h1>
              <div className="mx-25">

                {/* HEADER */}
                <ul className="flex justify-between font-bold">
                  <li>Item</li>
                  <li>Iron Only</li>
                  <li>Dry Clean / Wash & Iron</li>
                </ul>

                <hr className="border-t border-gray-300 my-4" />

                {/* DATA */}
                {prices.map((p) => (
                  <div>
                    <ul className="flex justify-between items-left space-y-6">
                      <li>{p.item}</li>
                      <li>{p.iron}</li>
                      <li>{p.dry}</li>
                    </ul>
                  </div>
                ))}

              </div>
            </div>
          </>
        )}

        {/* IMPORTANT NOTES  */}

        <div className="flex grid-cols-2 gap-7 mt-8 px-27">

          {/* FIRST CARD  */}

          <div className="rounded-[10px] p-8 w-[601px] h-[300px] shadow-md">
            <h4 className="font-bold text-[20px] pb-15 flex items-center gap-2">
              <CiCircleAlert className="text-green-900  font-bold" />
              Important Notes
            </h4>

            <ul className="space-y-3 text-[16px] list-disc pl-5">
              <li>Minimum order value for free delivery is $25.</li>
              <li>Express service has extra charge.</li>
              <li>Express Service (24h) carries a 50% surcharge.</li>
              <li>Prices may vary for silk, leather, or heavily stained items.</li>
            </ul>
          </div>

          {/* SECOND CARD  */}

          <div className="rounded-[10px] p-8 w-[601px] h-[300px] shadow-md">
            <h4 className="font-bold text-[20px] pb-15 flex items-center gap-2">
              <CiCircleAlert className="text-green-900  font-bold" />
              Payment Methods
            </h4>
            <p className="text-[16px]">
              We accept all major credit cards, Apple Pay, and cash on <br /> delivery.
              Payment is processed upon delivery of your clean <br /> clothes.</p>

            <div className="flex flex-wrap gap-3 pt-4">
              <button className="bg-[#DBDBDB] px-4 py-2 rounded-md text-[#868686] font-bold hover:bg-gray-300 transition">
                VISA
              </button>
              <button className="bg-[#DBDBDB] px-4 py-2 rounded-md text-[#868686] font-bold hover:bg-gray-300 transition">
                MasterCard
              </button>
              <button className="bg-[#DBDBDB] px-4 py-2 rounded-md text-[#868686] font-bold hover:bg-gray-300 transition">
                Amex
              </button>
              <button className="bg-[#DBDBDB] px-4 py-2 rounded-md text-[#868686] font-bold hover:bg-gray-300 transition">
                Cash
              </button>
            </div>
          </div>
        </div>

        {/* BUTTON  */}

        <div className="text-center my-10">
          <Link to="/track_order" ><button className="bg-[#ADC9D5] text-[#3A82A4] px-5 py-2 rounded-md text-[20px] font-bold">
            Track your order
          </button></Link>
        </div>
      </div>
    </>
  );
};

export default Pricing;