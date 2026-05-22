// import React, { useState } from 'react'
// import s1 from "../../assets/s1.png"
// import s2 from "../../assets/s2.png"
// import s3 from "../../assets/s3.png"
// import s4 from "../../assets/s4.png"
// import { TiArrowSortedDown } from "react-icons/ti";

// const Order_History = () => {
// const [showTimeBox, setShowTimeBox] = useState(false);
// const [selectedTime, setSelectedTime] = useState("");
//   const [filter, setFilter] = useState("All");
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Cancelled":
//         return "bg-red-500";
//       case "Delivered":
//         return "bg-green-500";
//       case "In Progress":
//         return "bg-yellow-500";
//       default:
//         return "bg-gray-400";
//     }
//   };

//   const order = [
//     { id: 1, status: "Delivered", image: s1 ,date: "10-04-26", order_id: "ABCS3456", service: "Dry clean", price: "$12000" },
//     { id: 2, status: "In Progress",image: s2 , date: "20-02-25", order_id: "ABHJK5678", service: "Laundry", price: "$2000" },
//     { id: 3, status: "Cancelled",image: s3 , date: "17-04-26", order_id: "XYZ1234", service: "Laundry", price: "$2000" },
//     { id: 4, status: "In Progress", image: s4 , date: "20-02-26", order_id: "LMN7890", service: "Laundry", price: "$2000" },
//     { id: 5, status: "Delivered", image: s1 , date: "20-02-26", order_id: "QWE4567", service: "Laundry", price: "$2000" },
//     { id: 6, status: "Delivered", image: s2 ,date: "20-2-24", order_id: "QWE4567", service: "Laundry", price: "$2000" },
//   ];

//   // ✅ FILTER LOGIC
//   // const filteredOrders =
//   //   filter === "All"
//   //     ? order
//   //     : order.filter((o) => o.status === filter);
//   const getFilteredByTime = (orders) => {
//     if (!selectedTime) return orders;

//     const today = new Date();

//     return orders.filter((o) => {
//       const [day, month, year] = o.date.split("-");
//       const orderDate = new Date(`20${year}`, month - 1, day);

//       const diffTime = today - orderDate;
//       const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

//       if (selectedTime === "Last 7 days")
//         return diffDays >= 0 && diffDays <= 7;

//       if (selectedTime === "Last 30 days")
//         return diffDays >= 0 && diffDays <= 30;

//       if (selectedTime === "2025")
//         return orderDate.getFullYear() === 2025;

//       if (selectedTime === "2024")
//         return orderDate.getFullYear() === 2024;

//       return true;
//     });
//   };

// const filteredOrders =
//   filter === "All"
//     ? getFilteredByTime(order)
//     : getFilteredByTime(order.filter((o) => o.status === filter));

//   return (
//     <div className="h-[487px] w-[700px] mb-30 ml-50">

//       {/* STATUS BUTTONS */}
//       <div className="flex gap-5">

//         <button onClick={() => setFilter("All")} className="flex items-center gap-2 text-gray-700 px-2">
//         <span className="w-2 h-2 bg-blue-500 rounded-full"></span>All
//         </button>
//         <button onClick={() => setFilter("In Progress")} className="flex items-center gap-2 text-gray-700 px-2">
//         <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>In Progress
//         </button>
//         <button onClick={() => setFilter("Delivered")} className="flex items-center gap-2 text-gray-700 px-2 ">
//         <span className="w-2 h-2 bg-green-500 rounded-full"></span>Delivered
//         </button>
//         <button onClick={() => setFilter("Cancelled")} className="flex items-center gap-2 text-gray-700 px-2">
//         <span className="w-2 h-2 bg-red-500 rounded-full"></span>Cancelled
//         </button>
        
//   <div className="relative ml-auto">

//   {/* Time Button */}
//   <button
//     onClick={() => setShowTimeBox(!showTimeBox)}className="border border-blue-500 border-2 text-blue-500 rounded px-3 py-1 flex items-center gap-2">
//     <span>Time</span>
//     <TiArrowSortedDown />
//   </button>

//   {/* Dropdown */}
//   {showTimeBox && (
//     <div className="absolute right-0 mt-2 w-[200px] bg-white shadow-xl rounded-lg p-4 z-50">

//       <div className="flex flex-col gap-2">

//         <button
//           onClick={() => {
//             setSelectedTime("Last 7 days");
//             setShowTimeBox(false);
//           }}
//           className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">
//           Last 7 days
//         </button>

//         <button
//           onClick={() => {
//             setSelectedTime("Last 30 days");
//             setShowTimeBox(false);
//           }}
//           className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">
//           Last 30 days
//         </button>

//         <button
//           onClick={() => {
//             setSelectedTime("2025");
//             setShowTimeBox(false);
//           }}
//           className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">
//           2025
//         </button>

//          <button
//           onClick={() => {
//             setSelectedTime("2024");
//             setShowTimeBox(false);
//           }}
//           className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">
//           2024
//         </button>

//       </div>

//       {/* Clear Filter */}
//       <button
//         onClick={() => {setSelectedTime("");setShowTimeBox(false);}}
//         className="mt-3 w-full text-black py-1 rounded bg-[#3A82A4] text-white">
//         Clear Filter
//       </button>
//     </div>
//   )}
// </div>
//       </div>
//       {/* ORDERS */}

// <div className="grid gap-5 mt-9 w-[700px] max-h-[454px] overflow-y-auto">
//         {filteredOrders.map((O) => (
//           <div key={O.id} className="border border-gray-400 p-4 rounded">
// <div className="flex items-center gap-2">
//   <span className={`w-2 h-2 rounded-full ${getStatusColor(O.status)}`}></span>
//   <span className="text-gray-700">{O.status}</span>
//    <span>{O.date}</span>
// </div>
//             <div className="pt-5 flex items-center gap-4">
//               <img src={O.image} className="h-20 w-20 rounded" />
//               <div className="flex flex-col space-y-2 ml-5">
//                 <span className="font-bold text-[15px]">{O.order_id}</span>
//                 <span className="text-gray-600 text-sm">{O.service}</span>
//                 <span className="font-semibold">{O.price}</span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//     </div>
//   )
// }

// export default Order_History




import React, { useEffect, useState } from 'react'
import s1 from "../../assets/s1.png"
import s2 from "../../assets/s2.png"
import s3 from "../../assets/s3.png"
import s4 from "../../assets/s4.png"
import { TiArrowSortedDown } from "react-icons/ti";
import api from "../../api/api"; // ✅ import api

const Order_History = () => {

const [showTimeBox, setShowTimeBox] = useState(false);
const [selectedTime, setSelectedTime] = useState("");
const [filter, setFilter] = useState("All");


// ✅ orders state
const [order, setOrder] = useState([]);


// ✅ API CALL
useEffect(() => {

  const fetchOrders = async () => {

    try {

      const response = await api.get("user/view_order_history/");

      // ✅ convert api data to your existing UI format
      const formattedOrders = response.data.orders.map((item, index) => ({

        id: index + 1,

        status: item.status || "Delivered",

        image:
          item.service_type === "Dry clean"
            ? s1
            : item.service_type === "Laundry"
            ? s2
            : item.service_type === "Wash"
            ? s3
            : s4,

        date: new Date(item.date).toLocaleDateString("en-GB"),

        order_id: item.order_id || `ORD${index + 1000}`,

        service: item.service_type,

        price: `₹${item.amount}`,

      }));

      setOrder(formattedOrders);

    } catch (error) {

      console.log(error);

    }
  };

  fetchOrders();

}, []);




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



  const getFilteredByTime = (orders) => {
    if (!selectedTime) return orders;

    const today = new Date();

    return orders.filter((o) => {

      const [day, month, year] = o.date.split("/");
      const orderDate = new Date(year, month - 1, day);

      const diffTime = today - orderDate;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (selectedTime === "Last 7 days")
        return diffDays >= 0 && diffDays <= 7;

      if (selectedTime === "Last 30 days")
        return diffDays >= 0 && diffDays <= 30;

      if (selectedTime === "2025")
        return orderDate.getFullYear() === 2025;

      if (selectedTime === "2024")
        return orderDate.getFullYear() === 2024;

      return true;
    });
  };



const filteredOrders =
  filter === "All"
    ? getFilteredByTime(order)
    : getFilteredByTime(order.filter((o) => o.status === filter));



  return (
    <div className="h-[487px] w-[700px] mb-30 ml-50">

      {/* STATUS BUTTONS */}
      <div className="flex gap-5">

        <button onClick={() => setFilter("All")} className="flex items-center gap-2 text-gray-700 px-2">
        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>All
        </button>

        <button onClick={() => setFilter("In Progress")} className="flex items-center gap-2 text-gray-700 px-2">
        <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>In Progress
        </button>

        <button onClick={() => setFilter("Delivered")} className="flex items-center gap-2 text-gray-700 px-2 ">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>Delivered
        </button>

        <button onClick={() => setFilter("Cancelled")} className="flex items-center gap-2 text-gray-700 px-2">
        <span className="w-2 h-2 bg-red-500 rounded-full"></span>Cancelled
        </button>

  <div className="relative ml-auto">

  {/* Time Button */}
  <button
    onClick={() => setShowTimeBox(!showTimeBox)}
    className="border border-blue-500 border-2 text-blue-500 rounded px-3 py-1 flex items-center gap-2">

    <span>Time</span>
    <TiArrowSortedDown />

  </button>

  {/* Dropdown */}
  {showTimeBox && (
    <div className="absolute right-0 mt-2 w-[200px] bg-white shadow-xl rounded-lg p-4 z-50">

      <div className="flex flex-col gap-2">

        <button
          onClick={() => {
            setSelectedTime("Last 7 days");
            setShowTimeBox(false);
          }}
          className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">

          Last 7 days

        </button>

        <button
          onClick={() => {
            setSelectedTime("Last 30 days");
            setShowTimeBox(false);
          }}
          className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">

          Last 30 days

        </button>

        <button
          onClick={() => {
            setSelectedTime("2025");
            setShowTimeBox(false);
          }}
          className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">

          2025

        </button>

         <button
          onClick={() => {
            setSelectedTime("2024");
            setShowTimeBox(false);
          }}
          className="text-left hover:bg-[#3A82A4] hover:text-white p-2 rounded">

          2024

        </button>

      </div>

      {/* Clear Filter */}
      <button
        onClick={() => {
          setSelectedTime("");
          setShowTimeBox(false);
        }}
        className="mt-3 w-full text-black py-1 rounded bg-[#3A82A4] text-white">

        Clear Filter

      </button>
    </div>
  )}
</div>
      </div>

      {/* ORDERS */}

<div className="grid gap-5 mt-9 w-[700px] max-h-[454px] overflow-y-auto">

        {filteredOrders.map((O) => (

          <div key={O.id} className="border border-gray-400 p-4 rounded">

<div className="flex items-center gap-2">

  <span className={`w-2 h-2 rounded-full ${getStatusColor(O.status)}`}></span>

  <span className="text-gray-700">{O.status}</span>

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