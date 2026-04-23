import React, { useState } from 'react'
import s1 from "../../assets/s1.png"
import s2 from "../../assets/s2.png"
import s3 from "../../assets/s3.png"
import s4 from "../../assets/s4.png"

const Order_History = () => {
  const [filter, setFilter] = useState("All");
  const getStatusColor = (status) => {
    switch (status) {
      case "Cancelled":
        return "bg-red-500";
      case "Delivered":
        return "bg-green-500";
      case "In Progress":
        return "bg-yellow-500";
      default:
        return "bg-gray-400";
    }
  };

  const order = [
    { id: 1, status: "Delivered", image: s1 ,date: "10-2-26", order_id: "ABCS3456", service: "Dry clean", price: "$12000" },
    { id: 2, status: "In Progress",image: s2 , date: "20-2-26", order_id: "ABHJK5678", service: "Laundry", price: "$2000" },
    { id: 3, status: "Cancelled",image: s3 , date: "20-2-26", order_id: "XYZ1234", service: "Laundry", price: "$2000" },
    { id: 4, status: "In Progress", image: s4 , date: "20-2-26", order_id: "LMN7890", service: "Laundry", price: "$2000" },
    { id: 5, status: "Delivered", image: s1 , date: "20-2-26", order_id: "QWE4567", service: "Laundry", price: "$2000" },
    { id: 6, status: "Delivered", image: s2 ,date: "20-2-26", order_id: "QWE4567", service: "Laundry", price: "$2000" },
  ];

  // ✅ FILTER LOGIC
  const filteredOrders =
    filter === "All"
      ? order
      : order.filter((o) => o.status === filter);

  return (
    <div className="h-[487px] w-[700px] mb-30 ml-50">

      {/* STATUS BUTTONS */}
      <div className="flex gap-5">
        <button onClick={() => setFilter("All")} className="bg-blue-500 text-white rounded px-2">All</button>
        <button onClick={() => setFilter("In Progress")} className="bg-yellow-500 text-white rounded px-2">In Progress</button>
        <button onClick={() => setFilter("Delivered")} className="bg-green-500 text-white rounded px-2">Delivered</button>
        <button onClick={() => setFilter("Cancelled")} className="bg-red-500 text-white rounded px-2">Cancelled</button>
      </div>

      {/* ORDERS */}

<div className="grid gap-5 mt-9 w-[700px] max-h-[454px] overflow-y-auto">
        {filteredOrders.map((O) => (
          <div key={O.id} className="border border-gray-400 p-4 rounded">
            <div className="flex items-center gap-3">
              <button className={`text-white rounded px-2 ${getStatusColor(O.status)}`}>
                {O.status}
              </button>
              <span>{O.date}</span>
            </div>

            <div className="pt-5 flex items-center gap-4">
              <img src={O.image} className="h-20 w-20 rounded" />

              <div className="flex flex-col space-y-2 ml-5">
                <span className="font-bold text-[15px]">{O.order_id}</span>
                <span className="text-gray-600 text-sm">{O.service}</span>
                <span className="font-semibold">{O.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Order_History