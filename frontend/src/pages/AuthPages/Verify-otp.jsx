import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import ENV from "../../config/env";
import { toast } from "react-toastify";

import NavigationLink from "../../components/NavigationComponents/NavigationLink";

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 60 seconds
  const [resendTimer, setResendTimer] = useState(60);
  const [resendLoading, setResendLoading] = useState(false);

  // Countdown
  useEffect(() => {
    if (resendTimer <= 0) return;

    const timer = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTimer]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Verify OTP API call
      const response = await axios.post(`${ENV.API_URL}/verify-otp`, {
        email,
        otp,
      });

      console.log(response.data);

      toast.success(response.data.message || "OTP verified successfully");

      // After successful verification
      navigate("/reset-password", {
        state: {
          email,
          resetToken: response.data.resetToken,
        },
      });
    } catch (error) {
      console.error("VERIFY OTP ERROR:", error);
      console.error("RESPONSE:", error.response?.data);

      toast.error(error.response?.data?.message || "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendTimer > 0 || resendLoading) return;

    try {
      setResendLoading(true);

      // Resend OTP API call
      const response = await axios.post(`${ENV.API_URL}/resend-otp`, {
        email,
      });

      console.log(response.data);

      toast.success(response.data.message || "New OTP sent successfully");

      setOtp("");

      // Restart timer
      setResendTimer(60);
    } catch (error) {
      console.error("RESEND OTP ERROR:", error);

      toast.error(error.response?.data?.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-50 flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-5xl h-full max-h-162.5 bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side */}
        <div className="hidden md:flex bg-slate-900 text-white p-10 lg:p-14 flex-col justify-between">
          <div>
            <NavigationLink
              to="/"
              className="text-2xl font-bold tracking-tight"
            >
              Role<span className="text-indigo-400">Fit</span>
            </NavigationLink>

            <div className="mt-5">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Verify your
                <span className="text-indigo-400"> email.</span>
              </h1>

              <p className="mt-6 text-slate-300 text-base lg:text-lg leading-relaxed">
                Enter the verification code we sent to your email address.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 RoleFit. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-6 sm:p-10 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">
            {/* Mobile Logo */}
            <div className="md:hidden mb-8">
              <NavigationLink
                to="/"
                className="text-2xl font-bold tracking-tight text-slate-900"
              >
                Role<span className="text-indigo-600">Fit</span>
              </NavigationLink>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Verify OTP</h2>

              <p className="mt-3 text-slate-500 leading-relaxed">
                We sent a 6-digit verification code to
              </p>

              <p className="mt-1 font-medium text-slate-900 break-all">
                {email || "your email"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="otp"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Verification code
                </label>

                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 6);

                    setOtp(value);
                  }}
                  required
                  className="w-full h-12 px-4 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-center tracking-[0.5em] text-lg font-semibold"
                />
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="cursor-pointer w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify OTP"
                )}
              </button>
            </form>

            {/* Resend OTP */}
            <div className="text-center mt-6">
              <p className="text-sm text-slate-500">Didn't receive the code?</p>

              {resendTimer > 0 ? (
                <div className="mt-2 text-sm text-slate-400">
                  Resend OTP in{" "}
                  <span className="font-semibold text-slate-600 tabular-nums">
                    {formatTime(resendTimer)}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={resendLoading}
                  className="cursor-pointer mt-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-all duration-200 animate-pulse disabled:animate-none"
                >
                  {resendLoading ? "Sending..." : "Resend OTP"}
                </button>
              )}
            </div>

            {/* Back */}
            <div className="text-center mt-7">
              <NavigationLink
                to="/forgot-password"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                ← Change email
              </NavigationLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
