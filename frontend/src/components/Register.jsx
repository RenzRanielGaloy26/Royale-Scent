import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiShow, BiHide } from "react-icons/bi";
import bgImage from "../assets/pexels-didsss-1190829.jpg";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

// Axios configuration
axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:5000";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Button loading state

  // Validation function for the registration form
  const validateForm = () => {
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please complete all required fields.", { autoClose: 1000 });
      return false;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/; // Restricting to Gmail addresses
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid Gmail address.", { autoClose: 1000 });
      return false;
    }

    // Password must be at least 8 characters, contain one uppercase letter and one special character
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must contain at least 8 characters, including one uppercase letter and one special character.",
        { autoClose: 1000 }
      );
      return false;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match. Please try again.", { autoClose: 1000 });
      return false;
    }

    return true;
  };

  // Handle user registration
  const registerUser = async (e) => {
    e.preventDefault();

    // If validation fails, return early
    if (!validateForm()) return;

    setIsLoading(true); // Start loading state on button click

    try {
      const res = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });

      const { success, message } = res.data;
      
      if (success) {
        toast.success(message || "Registration successful!", { autoClose: 1000 });
        setTimeout(() => navigate("/verify-email"), 1000); // Redirect to email verification page
      } else {
        toast.error(message || "Registration failed. Please try again.", { autoClose: 1000 });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An error occurred during registration. Please try again later.",
        { autoClose: 1000 }
      );
    } finally {
      setIsLoading(false); // End loading state when the request finishes
    }
  };

  return (
    <div
      className="flex h-screen items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <ToastContainer />
      <div className="flex w-[550px] max-w-[90vw] flex-col rounded-lg bg-white shadow-[4px_4px_8px_0_rgba(0,0,0,0.3)] sm:flex-row sm:translate-x-70 h-[600px]">
        <div className="flex flex-1 flex-col justify-center rounded-lg bg-transparent px-20 py-10 shadow-sm">
          <h2 className="mb-10 text-center text-3xl font-semibold text-[#1E1C36]">
            Register
          </h2>

          <form className="flex flex-col" onSubmit={registerUser}>
            {/* Full Name */}
            <div className="relative mb-8">
              <input
                type="text"
                id="name"
                autoComplete="off"
                className="peer w-full rounded border border-gray-400 bg-transparent px-3 py-2 text-black text-base outline-none transition-all duration-200 focus:border-[#1E1C36]"
                placeholder=" "
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label
                htmlFor="name"
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200 ${
                  name ? "-top-2 text-xs text-[#1E1C36]" : "top-2 text-base text-gray-500"
                } peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                Full Name
              </label>
            </div>

            {/* Email */}
            <div className="relative mb-8">
              <input
                type="email"
                id="email"
                autoComplete="off"
                className="peer w-full rounded border border-gray-400 bg-transparent px-3 py-2 text-black text-base outline-none transition-all duration-200 focus:border-[#1E1C36]"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label
                htmlFor="email"
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200 ${
                  email ? "-top-2 text-xs text-[#1E1C36]" : "top-2 text-base text-gray-500"
                } peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                Email
              </label>
            </div>

            {/* Password */}
            <div className="relative mb-8">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="peer w-full rounded border border-gray-400 bg-transparent px-3 py-2 pr-10 text-black text-base outline-none transition-all duration-200 focus:border-[#1E1C36]"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label
                htmlFor="password"
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200 ${
                  password ? "-top-2 text-xs text-[#1E1C36]" : "top-2 text-base text-gray-500"
                } peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-600 hover:text-[#1E1C36]"
              >
                {showPassword ? <BiHide size={22} /> : <BiShow size={22} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative mb-8">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                className="peer w-full rounded border border-gray-400 bg-transparent px-3 py-2 pr-10 text-black text-base outline-none transition-all duration-200 focus:border-[#1E1C36]"
                placeholder=" "
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <label
                htmlFor="confirmPassword"
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200 ${
                  confirmPassword ? "-top-2 text-xs text-[#1E1C36]" : "top-2 text-base text-gray-500"
                } peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                Confirm Password
              </label>
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-gray-600 hover:text-[#1E1C36]"
              >
                {showConfirmPassword ? <BiHide size={22} /> : <BiShow size={22} />}
              </button>
            </div>

                        {/* Register Button */}
            <button
              type="submit"
              disabled={isLoading} // Disable button when loading
              className={`mx-auto w-[140px] rounded bg-[#1E1C36] px-6 py-2 text-white shadow-md transition-colors duration-300 cursor-pointer ${
                isLoading ? "bg-gray-400 cursor-not-allowed" : "hover:bg-[#2a2a4d]"
              }`}
            >
              {isLoading ? "Registering..." : "Register"}
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-gray-900">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#1E1C36] hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

