import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import api from "../api/api";

const Checkout = () => {

  const stripe = useStripe();
  const elements = useElements();

  const handlePayment = async () => {

    try {

      const token = localStorage.getItem("access");

      console.log("Token:", token);

      const res = await api.post(
        "user/create_payment_intent/",
        { amount: 100 },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Django response:", res.data);

      const clientSecret = res.data.client_secret;

      console.log("Client secret:", clientSecret);

      const result = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        }
      );

      console.log("Full result:", result);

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
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white shadow-lg rounded-2xl p-8 w-[400px]">

        <h2 className="text-2xl font-bold text-center mb-6">
          Secure Payment
        </h2>

        <div className="border border-gray-300 rounded-lg p-4 mb-6">

          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#32325d",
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

        <button
          onClick={handlePayment}
          disabled={!stripe}
          className="w-full bg-yellow-500 hover:bg-yellow-600 transition-all duration-300 text-white font-semibold py-3 rounded-xl shadow-md disabled:bg-gray-400"
        >
          Pay Now
        </button>

      </div>

    </div>
  );
};

export default Checkout;