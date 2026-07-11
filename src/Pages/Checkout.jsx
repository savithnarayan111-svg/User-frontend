// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
// import api from "../api/api";

// const Checkout = () => {

//   const stripe = useStripe();
//   const elements = useElements();

//   const handlePayment = async () => {

//     try {

//       const token = localStorage.getItem("access");

//       console.log("Token:", token);

//       const res = await api.post(
//         "user/create_payment_intent/",
//         { amount: 100 },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       console.log("Django response:", res.data);

//       const clientSecret = res.data.client_secret;

//       console.log("Client secret:", clientSecret);

//       const result = await stripe.confirmCardPayment(
//         clientSecret,
//         {
//           payment_method: {
//             card: elements.getElement(CardElement),
//           },
//         }
//       );

//       console.log("Full result:", result);

//       if (result.error) {

//         alert(result.error.message);

//       } else if (
//         result.paymentIntent.status === "succeeded"
//       ) {

//         alert("Payment successful ✅");
//       }

//     } catch (error) {

//       console.log(
//         "Catch error:",
//         error.response?.data
//       );

//       alert(
//         error.response?.data?.error ||
//         "Payment failed"
//       );
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">

//       <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px]">

//         <h2 className="text-2xl font-bold text-center mb-6">
//           Secure Payment
//         </h2>

//         <div className="border border-gray-300 rounded-lg p-4 mb-6">

//           <CardElement
//             options={{
//               style: {
//                 base: {
//                   fontSize: "16px",
//                   color: "#32325d",
//                   "::placeholder": {
//                     color: "#a0aec0",
//                   },
//                 },
//                 invalid: {
//                   color: "#e53e3e",
//                 },
//               },
//             }}
//           />

//         </div>

//         <button
//           onClick={handlePayment}
//           disabled={!stripe}
//           className="w-full bg-yellow-500 hover:bg-yellow-600 transition-all duration-300 text-white font-semibold py-3 rounded-xl shadow-md disabled:bg-gray-400"
//         >
//           Pay Now
//         </button>

//       </div>

//     </div>
//   );
// };

// export default Checkout;

// import {
//   CardElement,
//   useStripe,
//   useElements,
// } from "@stripe/react-stripe-js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import api from "../api/api";





const Checkout = () => {

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  // STATES

  const [Bag_Type, setBag_Type] = useState("small");
  const [count, setCount] = useState(1);
  const [deliveryType, setDeliveryType] = useState("normal");

  // PRICES

  const smallPrice = 100;
  const largePrice = 200;

  const bagPrice =
    Bag_Type === "small"
      ? smallPrice
      : largePrice;

  const deliveryCharge =
    deliveryType === "express"
      ? 50
      : 0;

  const total =
    bagPrice * count + deliveryCharge;

  // PAYMENT
const handlePayment = async () => {

  try {

    const token = localStorage.getItem("access");

    // 1. CREATE ORDER
    const booking_order_id =
         localStorage.getItem("booking_order_id");
    const orderRes = await api.post(
      "user/order/",
      {
        booking_order_id,
        Bag_type: Bag_Type,
        quantity: count,
        Delivery_Type: deliveryType,
        amount: total,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Order Response:", orderRes.data);

    // ORDER ID

    const orderId = orderRes.data.order_id;

    // 2. CREATE PAYMENT INTENT

const paymentRes = await api.post(
  "user/create_payment_intent/",
  {
    Bag_type: Bag_Type,
    count: count,
    delivery_type: deliveryType,
  },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(
      "Payment Intent:",
      paymentRes.data
    );

    // CLIENT SECRET

    const clientSecret =
      paymentRes.data.client_secret;

    // 3. CONFIRM PAYMENT

    const result =
      await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(
              CardElement
            ),
          },
        }
      );

    console.log("Stripe Result:", result);

    // 4. PAYMENT FAILED

    if (result.error) {

      await api.patch(
        `user/order_status/${orderId}/`,
        {
          status: "FAILED",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(result.error.message);

    }

    // 5. PAYMENT SUCCESS

    else if (
      result.paymentIntent.status ===
      "succeeded"
    ) {

      await api.patch(
        `user/order_status/${orderId}/`,
        {
          status: "SUCCESS",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Payment Successful ✅");

      navigate("/track_order");
    }

  } catch (error) {

    // console.log(
    //   "Catch Error:",
    //   error.response?.data
    // );

    alert(
      error.response?.data?.error ||
      "Payment Failed"
    );
  }
};
  return (

    <div className="min-h-screen bg-[#f5f5f7] flex justify-center items-center p-6">

      <div className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="bg-[#f7f7f7] p-10 flex flex-col justify-between">

          <div>

            <div className="flex items-center gap-3 mb-8">

              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold">
                C
              </div>

              <span className="font-semibold text-xl">
                ComfortPlus
              </span>

              {/* <span className="bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                TEST MODE
              </span> */}

            </div>

            <h2 className="text-gray-500 text-lg mb-2">
              Laundry Payment
            </h2>

            <h1 className="text-5xl font-bold mb-10">
              ₹{total}
            </h1>

            {/* CALCULATION FIELDS */}

            <div className="space-y-6">

              {/* BAG TYPE */}

              <div>

                <label className="block mb-2 text-gray-600">
                  Bag Type
                </label>

                <select
                  value={Bag_Type}
                  onChange={(e) =>
                    setBag_Type(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl outline-none"
                >

                  <option value="small">
                    Small Bag - ₹100
                  </option>

                  <option value="large">
                    Large Bag - ₹200
                  </option>

                </select>

              </div>

              {/* COUNT */}

              <div>

                <label className="block mb-2 text-gray-600">
                  Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  value={count}
                  onChange={(e) =>
                    setCount(
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="w-full border p-4 rounded-xl outline-none"
                />

              </div>

              {/* DELIVERY */}

              <div>

                <label className="block mb-2 text-gray-600">
                  Delivery Type
                </label>

                <select
                  value={deliveryType}
                  onChange={(e) =>
                    setDeliveryType(
                      e.target.value
                    )
                  }
                  className="w-full border p-4 rounded-xl outline-none"
                >

                  <option value="normal">
                    Normal Delivery
                  </option>

                  <option value="express">
                    Express Delivery (+₹50)
                  </option>

                </select>

              </div>

            </div>

            {/* PRICE DETAILS */}

            <div className="border-t mt-10 pt-6 space-y-4">

              <div className="flex justify-between text-gray-600">

                <span>Bag Price</span>

                <span>
                  ₹{bagPrice}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>Count</span>

                <span>
                  {count}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>
                  Delivery Charge
                </span>

                <span>
                  ₹{deliveryCharge}
                </span>

              </div>

              <div className="flex justify-between font-bold text-2xl pt-4 border-t">

                <span>Total</span>

                <span>
                  ₹{total}
                </span>

              </div>

            </div>

          </div>

          {/* <div className="mt-10 text-sm text-gray-400 flex gap-5">

            <span>
              Powered by Stripe
            </span>

            <span>Terms</span>

            <span>Privacy</span>

          </div> */}

        </div>

        {/* RIGHT SIDE */}

        <div className="p-10">

          <button className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold mb-8">

            Pay ₹{total}

          </button>

          <div className="flex items-center gap-4 mb-8">

            <div className="flex-1 h-[1px] bg-gray-300"></div>

            <span className="text-gray-500 text-sm">
              Or pay with card
            </span>

            <div className="flex-1 h-[1px] bg-gray-300"></div>

          </div>

          {/* EMAIL */}

          <div className="space-y-5">

            <div>

              <label className="text-sm text-gray-600 mb-2 block">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-black"
              />

            </div>

            {/* PAYMENT */}

            <div>

              <label className="text-sm text-gray-600 mb-3 block">
                Payment details
              </label>

              <div className="border rounded-xl p-5">

                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#32325d",
                        fontFamily:
                          "Arial, sans-serif",
                        "::placeholder": {
                          color: "#a0aec0",
                        },
                      },
                      invalid: {
                        color: "#e53e3e",
                      },
                    },
                  }}
                />

              </div>

            </div>

            {/* BUTTON */}

            <button
              onClick={handlePayment}
              disabled={!stripe}
              className="w-full bg-[#2f2648] hover:bg-[#241c3d] transition-all duration-300 text-white py-4 rounded-xl text-lg font-semibold"
            >

              Pay ₹{total}

            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;