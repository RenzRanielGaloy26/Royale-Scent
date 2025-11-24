import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiShow, BiHide } from "react-icons/bi";
import bgImage from "../assets/pexels-didsss-1190829.jpg";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Set up Axios defaults for credentials and base URL
axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:5000";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Button loading state

  // Login function to handle API call
  const loginUser = async (e) => {
    e.preventDefault();

    // Validate form (ensure both email and password are provided)
    if (!email || !password) {
      toast.error("Please complete all required fields.", { autoClose: 1000 });
      return;
    }

    setIsLoading(true); // Start loading state on button click

    try {
      const res = await axios.post("/api/auth/login", { email, password });
      const { success, user, message, isVerified, role } = res.data;
      localStorage.setItem("token", res.data.token);
      if (user)
        localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.role === "admin") {
        toast.success(message || "Welcome Admin!", { autoClose: 1500 });
        navigate("/Dashboard");
        return;
      } else {
        if (res.data.role === "user" && !isVerified) {
          toast.error(
            "Your email is not verified. A new verification code has been sent.",
            {
              autoClose: 1500,
            }
          );
          navigate("/verify-email"); // dito na talaga pupunta
          return;
        } else {
          toast.success(message || "Login successful!", { autoClose: 1500 });
          navigate("/Homepage");
        }
      }
    } catch (error) {
      // Handle error (e.g., network failure or invalid credentials)
      toast.error(
        error.response?.data?.message ||
          "An error occurred during login. Please try again later.",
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
            Login
          </h2>

          <form className="flex flex-col" onSubmit={loginUser}>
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
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200
                  ${
                    email
                      ? "-top-2 text-xs text-[#1E1C36]"
                      : "top-2 text-base text-gray-500"
                  }
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
              >
                Email
              </label>
            </div>

            {/* Password Field */}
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
                className={`absolute left-3 bg-white px-1 text-base text-gray-500 transition-all duration-200
                  ${
                    password
                      ? "-top-2 text-xs text-[#1E1C36]"
                      : "top-2 text-base text-gray-500"
                  }
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#1E1C36]`}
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

            {/* Forgot Password Link */}
            <Link
              to={"/Forgot-Password"}
              className="mb-6 -mt-6 text-right text-sm text-gray-700 hover:underline cursor-pointer"
            >
              Forgot Password?
            </Link>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading} // Disable button when loading
              className={`mx-auto w-[140px] rounded bg-[#1E1C36] px-6 py-2 text-white shadow-md transition-colors duration-300 cursor-pointer ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "hover:bg-[#2a2a4d]"
              }`}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-gray-900">
            Don’t have an account?{" "}
            <Link
              to={"/Register"}
              className="font-bold text-[#1E1C36] hover:underline"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
