import { Link } from "react-router-dom";
import mark from "../assets/mark.png"
import normal from "../assets/normal.png"
import express from "../assets/express.png"
import works from "../assets/works.png"

const Works = () => {
  return (
    <div className="mx-9">

      {/* Heading */}
      <div className="text-center py-15">
        <h1 className="text-[35px] font-bold">
          How It Works
        </h1>
        <p className="text-[16px] text-gray-500 my-2">
          We've streamlined the laundry process to give you more free time.
          <br />
          Here's how simple it is.
        </p>
      </div>

      <img src={works} className="h-[1138px] w-[756px] ml-50 mt-20" />

      {/* Cards */}
      <div className="flex mx-15 mt-50 mb-20 justify-around">

        {/* Normal */}

        <div className="bg-white shadow-lg rounded-[10px] p-9 w-[600px] h-[444px]">
          <img src={normal} alt="" />
          <h3 className="font-semibold text-[20px] pt-7">Normal Service</h3>
          <p className="text-gray-600 py-3 text-[18px]">
            Standard turnaround time of 48 hours. Perfect for <br /> your regular weekly laundry.
          </p>

          <ul className="mt-4 text-[18px] space-y-7 text-gray-600">
            <li className="flex items-center gap-5">
              <img src={mark} alt="" className="w-4 h-4" />
              <span>Collected today, delivered day after tomorrow</span>
            </li>

            <li className="flex items-center gap-5">
              <img src={mark} alt="" className="w-4 h-4" />
              <span>Best value pricing</span>
            </li>

            <li className="flex items-center gap-5">
              <img src={mark} alt="" className="w-4 h-4" />
              <span>Available for all service types</span>
            </li>
          </ul>
        </div>

        {/* EXPRESS */}

        <div className="bg-white shadow-lg rounded-[10px] p-9 w-[600px] h-[444px]">

          <div className="relative">
            <span className="absolute right-5 bg-yellow-400 text-xs px-4 py-2 rounded text-white font-semibold">
              POPULAR
            </span>
          </div>
          <img src={express} alt="" />
          <h3 className="font-semibold text-[20px] pt-7">Express Service</h3>
          <p className="text-gray-600 py-3 text-[18px]">
            Quick turnaround in 24 hours. Ideal when you need <br /> your clothes fast.
          </p>

          <ul className="mt-4 text-[18px] space-y-7 text-gray-600">
            <li className="flex items-center gap-5">
              <img src={mark} alt="" className="w-4 h-4" />
              <span>Collected today, delivered tomorrow</span>
            </li>

            <li className="flex items-center gap-5">
              <img src={mark} alt="" className="w-4 h-4" />
              <span>50% surcharge applies</span>
            </li>

            <li className="flex items-center gap-5">
              <img src={mark} alt="" className="w-4 h-4" />
              <span>Prioritized handling</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Works