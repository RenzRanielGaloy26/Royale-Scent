import React, { useRef, useState, useEffect } from "react";
import bgImage from "../assets/pexels-didsss-1190829.jpg";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const inputsRef = useRef([]);
  const [email, setEmail] = useState(localStorage.getItem("emailForVerification") || "");
  const [timer, setTimer] = useState(60); // 60 seconds countdown
  const [canResend, setCanResend] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false); // For the verify button loading state
  const [isResending, setIsResending] = useState(false); // For the resend code button loading state

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else {
      setCanResend(true);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d$/.test(value)) {
      e.target.value = value;
      if (index < 5) inputsRef.current[index + 1]?.focus();
    } else {
      e.target.value = "";
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (/^\d+$/.test(pastedData)) {
      const digits = pastedData.slice(0, 6).split("");
      digits.forEach((digit, i) => {
        if (inputsRef.current[i]) {
          inputsRef.current[i].value = digit;
        }
      });
      const next = digits.length < 6 ? digits.length : 5;
      inputsRef.current[next]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = inputsRef.current.map((input) => input.value).join("");
    if (code.length < 6) {
      toast.error("Please enter the complete 6-digit verification code.", { autoClose: 1000 });
      return;
    }

    setIsVerifying(true); // Start loading state for verify button

    try {
      const res = await axios.post("/api/auth/verify-email", { code });
      if (res.data.success) {
        toast.success(res.data.message, { autoClose: 1000 });
        localStorage.removeItem("emailForVerification");
        setTimeout(() => navigate("/login"), 1000); // Delay navigation for 1 second
      } else {
        toast.error(res.data.message, { autoClose: 1000 });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An error occurred while verifying your email. Please try again.",
        { autoClose: 1000 }
      );
    } finally {
      setIsVerifying(false); // End loading state after response
    }
  };

  const resendCode = async () => {
    setIsResending(true); // Start loading state for resend button

    try {
      const res = await axios.post("/api/auth/resend-verification-email", { email });
      if (res.data.success) {
        toast.success(res.data.message, { autoClose: 1000 });
        setTimer(60); // Reset the timer to 60 seconds
        setCanResend(false); // Disable the resend button until the timer finishes
      } else {
        toast.error(res.data.message, { autoClose: 1000 });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "An error occurred. Please try again later.",
        { autoClose: 1000 }
      );
    } finally {
      setIsResending(false); // End loading state for resend button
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
            Email Verification
          </h2>

          <form className="flex flex-col items-center" onSubmit={handleSubmit}>
            <div className="flex justify-center gap-3 mb-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <input
                  key={i}
                  type="text"
                  inputMode="numeric"
                  maxLength="1"
                  className="h-12 w-12 rounded border border-gray-400 text-center text-xl text-gray-900 outline-none transition-all duration-200 focus:border-black focus:scale-105"
                  onChange={(e) => handleChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  onPaste={handlePaste}
                  ref={(el) => (inputsRef.current[i] = el)}
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={isVerifying} // Disable button when verifying
              className={`mx-auto w-[140px] rounded bg-[#1E1C36] px-6 py-2 text-white shadow-md transition-colors duration-300 cursor-pointer ${
                isVerifying ? "bg-gray-400 cursor-not-allowed" : "hover:bg-[#2a2a4d]"
              }`}
            >
              {isVerifying ? "Verifying..." : "Verify"}
            </button>
          </form>

          <div className="mt-5 text-center text-sm text-gray-900">
            Didn’t receive a code?{" "}
            <button
              onClick={resendCode}
              disabled={!canResend || isResending} // Disable button when can't resend or when resending
              className={`font-bold hover:underline ${canResend ? "text-[#1E1C36] cursor-pointer" : "text-gray-400 cursor-not-allowed"} ${isResending && "cursor-not-allowed text-gray-400"}`}
            >
              Resend Code {canResend ? "" : `(${timer}s)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
