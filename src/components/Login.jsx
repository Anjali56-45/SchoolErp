import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();

    if (email === "admin@gmail.com" && password === "123456") {
      console.log("✅ Credentials matched, redirecting...");
      navigate("/dashboard", { replace: true });
    } else {
      console.log("❌ Credentials did not match:", { email, password });
      alert("Invalid Email or Password!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col px-4 py-6 sm:justify-center sm:items-center">
      
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-6 sm:hidden"
      >
        <ArrowLeft size={20} />
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-6 sm:p-8 relative">

        {/* Back Button for larger screens (inside card) */}
        <button
          onClick={() => navigate(-1)}
          className="hidden sm:flex items-center gap-2 text-gray-500 hover:text-red-600 mb-4 text-sm"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <h2 className="text-2xl sm:text-3xl font-bold text-center text-red-600 mb-2">
          Login
        </h2>

        <p className="text-center text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base">
          Welcome Back
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

          <div>
            <label className="block mb-1.5 sm:mb-2 font-medium text-sm sm:text-base">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          <div>
            <label className="block mb-1.5 sm:mb-2 font-medium text-sm sm:text-base">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2.5 sm:py-3 rounded-lg text-sm sm:text-base hover:bg-black duration-300"
          >
            Login
          </button>

        </form>

        <div className="mt-5 sm:mt-6 text-center text-xs sm:text-sm text-gray-500">
          <p>
            <strong>Demo Credentials</strong>
          </p>
          <p>Email: admin@gmail.com</p>
          <p>Password: 123456</p>
        </div>

      </div>
    </div>
  );
};

export default Login;