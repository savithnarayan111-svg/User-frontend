 import React, { useState } from "react";
import api from "../api/api"
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate(); // ✅ inside component

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
const handleSubmit = (e) => {
  e.preventDefault();

  if (formData.password.length < 6) {
    alert("Password must be at least 6 characters");
    return; // ⛔ stop API call
  }

  api.post("user/signup/", formData)
    .then((res) => {
      alert("Signup successful");
      navigate("/login");
    })
    .catch((err) => {
      alert(err.response?.data?.message || "Signup failed");
      console.log(err);
    });
};

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">

      <form onSubmit={handleSubmit} className="bg-white w-[360px] p-8 rounded-[10px] shadow-lg">

        <h2 className="text-center text-xl font-semibold mb-1">
          Create Account
        </h2>

        <p className="text-center text-gray-500 text-sm mb-5">
          Join Comfort Plus today
        </p>

        <label className="text-sm mt-3 block">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter Full Name"
          className="w-full p-2.5 mt-1 border border-gray-300 rounded-md bg-gray-100"
          required
        />

        <label className="text-sm mt-3 block">Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="your@gmail.com"
          className="w-full p-2.5 mt-1 border border-gray-300 rounded-md bg-gray-100"
          required
        />

        <label className="text-sm mt-3 block">Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="1234567890"
          className="w-full p-2.5 mt-1 border border-gray-300 rounded-md bg-gray-100"
          required
        />

        <label className="text-sm mt-3 block">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter Password"
          className="w-full p-2.5 mt-1 border border-gray-300 rounded-md bg-gray-100"
          required
        />

        <button
          type="submit"
          className="w-full mt-5 p-2.5 rounded-md bg-[#3a7f9c] text-white font-medium"  
        >
          Create Account
        </button>

        <p className="text-xs text-gray-500 text-center mt-3">
          By creating an account, you agree to our Terms of Service and Privacy Policy.
        </p>

        <p className="text-center text-sm mt-2">
          Already have an account?{" "}
          <Link to="/login" className="text-[#2a86b6]">
            Sign In
          </Link>
        </p>

      </form>
    </div>
  );
};

export default Signup;