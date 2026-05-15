import { Link } from "react-router-dom";

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-green-50 px-4">

      <div className="bg-white shadow-2xl rounded-3xl p-10 text-center max-w-md w-full">

        <div className="text-6xl mb-4">
          ✅
        </div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful
        </h1>

        <p className="text-gray-600 mb-6">
          Your payment has been completed successfully.
        </p>

        <Link
          to="/"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-all"
        >
          Go To Home
        </Link>

      </div>

    </div>
  );
};

export default PaymentSuccess;