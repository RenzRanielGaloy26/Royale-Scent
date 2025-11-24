import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import bgImage from "../assets/pexels-didsss-1190829.jpg";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:5000";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Button loading state

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email", { autoClose: 1000 });
      return;
    }

    setIsLoading(true); // Start loading state

    try {
      const res = await axios.post("/api/auth/forgot-password", { email });

      if (res.data.success) {
        toast.success(res.data.message, { autoClose: 1000 });

        // Save email for the verification step
        localStorage.setItem("emailForPasswordReset", email);

        setTimeout(() => {
          navigate("/verify-forgot-password");
        }, 1200);
      } else {
        toast.error(res.data.message, { autoClose: 1000 });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "An error occurred. Please try again later.",
        { autoClose: 1000 }
      );
    } finally {
      setIsLoading(false); // Stop loading state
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
            Forgot Password
          </h2>

          <form className="flex flex-col" onSubmit={handleSubmit}>
            {/* Email Field */}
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading} // Disable button while loading
              className={`mx-auto w-[180px] rounded bg-[#1E1C36] px-6 py-2 text-white shadow-md transition-colors duration-300 cursor-pointer ${
                isLoading ? "bg-gray-400 cursor-not-allowed" : "hover:bg-[#2a2a4d]"
              }`}
            >
              {isLoading ? "Sending..." : "Continue"}
            </button>
          </form>

          {/* Link to Login */}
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

export default ForgotPassword;
