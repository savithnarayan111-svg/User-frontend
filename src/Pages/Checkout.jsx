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

import {
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import api from "../api/api";

const Checkout = () => {

  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async () => {

    try {

      const token = localStorage.getItem("access");

      const res = await api.post(
        "user/create_payment_intent/",
        { amount: 100 },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const clientSecret = res.data.client_secret;

      const result = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        }
      );

      if (result.error) {

        alert(result.error.message);

      } else if (
        result.paymentIntent.status === "succeeded"
      ) {

        alert("Payment successful ✅");
      }

    } catch (error) {

      console.log(
        "Catch error:",
        error.response?.data
      );

      alert(
        error.response?.data?.error ||
        "Payment failed"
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
                P
              </div>

              <span className="font-semibold text-xl">
                Powdur
              </span>

              <span className="bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                TEST MODE
              </span>

            </div>

            <h2 className="text-gray-500 text-lg mb-2">
              Pay Powdur
            </h2>

            <h1 className="text-5xl font-bold mb-10">
              $134.00
            </h1>

            {/* PRODUCTS */}

            <div className="space-y-6">

              <div className="flex justify-between items-center">

                <div className="flex gap-4">

                  <img
                    src="https://images.unsplash.com/photo-1585386959984-a41552231658?q=80&w=200"
                    alt=""
                    className="w-16 h-16 rounded-lg object-cover"
                  />

                  <div>

                    <h3 className="font-semibold">
                      Pure set
                    </h3>

                    <p className="text-gray-500">
                      Qty 1
                    </p>

                  </div>

                </div>

                <p className="font-semibold">
                  $65.00
                </p>

              </div>

              <div className="flex justify-between items-center">

                <div className="flex gap-4">

                  <img
                    src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=200"
                    alt=""
                    className="w-16 h-16 rounded-lg object-cover"
                  />

                  <div>

                    <h3 className="font-semibold">
                      Pure glow cream
                    </h3>

                    <p className="text-gray-500">
                      Qty 2
                    </p>

                  </div>

                </div>

                <p className="font-semibold">
                  $64.00
                </p>

              </div>

            </div>

            {/* PRICE DETAILS */}

            <div className="border-t mt-10 pt-6 space-y-4">

              <div className="flex justify-between text-gray-600">

                <span>Subtotal</span>
                <span>$129.00</span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>Shipping</span>
                <span>$5.00</span>

              </div>

              <div className="flex justify-between font-bold text-xl pt-4 border-t">

                <span>Total Due</span>
                <span>$134.00</span>

              </div>

            </div>

          </div>

          <div className="mt-10 text-sm text-gray-400 flex gap-5">

            <span>Powered by Stripe</span>
            <span>Terms</span>
            <span>Privacy</span>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="p-10">

          <button className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold mb-8">
             Pay
          </button>

          <div className="flex items-center gap-4 mb-8">

            <div className="flex-1 h-[1px] bg-gray-300"></div>

            <span className="text-gray-500 text-sm">
              Or pay with card
            </span>

            <div className="flex-1 h-[1px] bg-gray-300"></div>

          </div>

          {/* SHIPPING */}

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

            <div>

              <label className="text-sm text-gray-600 mb-2 block">
                Shipping information
              </label>

              <input
                type="text"
                placeholder="Name"
                className="w-full border rounded-t-xl p-4 outline-none"
              />

              <select className="w-full border-x border-b p-4 outline-none">

                <option>United States</option>
                <option>India</option>

              </select>

              <input
                type="text"
                placeholder="Address"
                className="w-full border-x border-b p-4 outline-none"
              />

              <input
                type="text"
                placeholder="City"
                className="w-full border-x border-b p-4 outline-none"
              />

              <div className="grid grid-cols-2">

                <input
                  type="text"
                  placeholder="State"
                  className="border-x border-b p-4 outline-none"
                />

                <input
                  type="text"
                  placeholder="ZIP"
                  className="border-r border-b p-4 outline-none"
                />

              </div>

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
                        fontFamily: "Arial, sans-serif",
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

            {/* CHECKBOX */}

            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4"
              />

              <p className="text-gray-600 text-sm">
                Billing address is same as shipping
              </p>

            </div>

            {/* BUTTON */}

            <button
              onClick={handlePayment}
              disabled={!stripe}
              className="w-full bg-[#2f2648] hover:bg-[#241c3d] transition-all duration-300 text-white py-4 rounded-xl text-lg font-semibold"
            >
              Pay
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Checkout;