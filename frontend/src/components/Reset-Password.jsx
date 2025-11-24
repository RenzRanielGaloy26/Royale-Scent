import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiShow, BiHide } from "react-icons/bi";
import bgImage from "../assets/pexels-didsss-1190829.jpg";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:5000"; // replace with your backend URL

const ResetPassword = () => {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // for loading state

  // Validate password form
  const validateForm = () => {
    if (!password || !confirmPassword) {
      toast.error("Please complete all required fields.");
      return false;
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must contain at least 8 characters, including one uppercase letter and one special character."
      );
      return false;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match. Please try again.");
      return false;
    }
    const resetCode = localStorage.getItem("codeForPasswordReset");
    if (!resetCode) {
      toast.error("Invalid or missing verification code");
      return false;
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const resetCode = localStorage.getItem("codeForPasswordReset");
    try {
      setIsLoading(true); // Set loading state to true before API call
      const res = await axios.post("/api/auth/reset-password", {
        code: resetCode,
        password,
      });

      if (res.data.success) {
        toast.success(res.data.message); // Displaying success message
        localStorage.removeItem("codeForPasswordReset");
        navigate("/login");
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "An error occurred. Please try again later."
      );
    } finally {
      setIsLoading(false); // Set loading state to false after API call
    }
  };

  return (
    <div
      className="flex h-screen items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <ToastContainer />
      <div className="flex w-[550px] max-w-[90vw] flex-col rounded-lg bg-white shadow-[4px_4px_8px_0_rgba(0,0,0,0.3)] sm:flex-row sm:translate-x-70 h-[600px]">
        <div className="flex flex-1 flex-col justify-center rounded-lg bg-transparent px-20 py-10 shadow-sm">
          <h2 className="mb-10 text-center text-3xl font-semibold text-[#1E1C36]">
            Reset Password
          </h2>

          <form className="flex flex-col" onSubmit={handleSubmit}>
            {/* New Password */}
            <div className="relative mb-8">
              <input
                type={showPassword ? "text" : "password"}
                placeholder=" "
                className="peer w-full rounded border border-gray-400 bg-transparent px-3 py-2 text-black text-base outline-none transition-all duration-200 focus:border-[#1E1C36]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200
                  ${
                    password
                      ? "-top-2 text-xs text-[#1E1C36]"
                      : "top-2 text-base text-gray-500"
                  }
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                New Password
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
                type={showConfirm ? "text" : "password"}
                placeholder=" "
                className="peer w-full rounded border border-gray-400 bg-transparent px-3 py-2 text-black text-base outline-none transition-all duration-200 focus:border-[#1E1C36]"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <label
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200
                  ${
                    confirmPassword
                      ? "-top-2 text-xs text-[#1E1C36]"
                      : "top-2 text-base text-gray-500"
                  }
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                Confirm Password
              </label>
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-2.5 text-gray-600 hover:text-[#1E1C36]"
              >
                {showConfirm ? <BiHide size={22} /> : <BiShow size={22} />}
              </button>
            </div>

            <button
              type="submit"
              className={`mx-auto w-[140px] rounded bg-[#1E1C36] px-6 py-2 text-white shadow-md transition-colors duration-300 hover:bg-[#2a2a4d] cursor-pointer ${
                isLoading ? "cursor-not-allowed opacity-50" : ""
              }`}
              disabled={isLoading} // Disable button when loading
            >
              {isLoading ? "Changing..." : "Change"}
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-gray-900">
            Remembered your password?{" "}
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

export default ResetPassword;
