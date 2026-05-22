import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api/api";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const from = location.state?.from?.pathname || "/";

    api.post("user/login/", formData)
      .then((res) => {

        console.log(res.data);

        localStorage.setItem("access", res.data.access);
        localStorage.setItem("refresh", res.data.refresh);

        console.log("Login success");

        navigate(from);
      })
      .catch((err) => {
        console.log(err.response?.data);
        alert("Invalid login credentials");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f6f8] px-4">

      <div className="bg-white w-full max-w-[360px] p-8 rounded-lg shadow-[0_5px_20px_rgba(0,0,0,0.08)] border-2 border-[#3fa3ff]">

        <h2 className="text-3xl font-bold text-center mb-1">
          Welcome Back
        </h2>

        <p className="text-center text-gray-500 text-sm mb-5">
          Sign in to your account
        </p>

        <form onSubmit={handleLogin} className="flex flex-col">

          <input
            type="text"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mb-3 border border-gray-300 rounded-md outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 mb-3 border border-gray-300 rounded-md outline-none"
          />

          <div className="flex justify-between items-center text-xs mb-4">

            <label className="flex items-center gap-1">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="text-[#2a7fa5]"
            >
              Forgot password?
            </Link>

          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#2a7fa5] text-white rounded-md mb-4"
          >
            Sign in
          </button>

        </form>

        <div>
          <button className="w-full py-3 bg-[#333] text-white rounded-md">
            Or sign in with Google
          </button>
        </div>

        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-[#2a7fa5] no-underline"
          >
            Register now
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Login;