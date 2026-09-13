import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavigationLink from "../../components/NavigationComponents/NavigationLink";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // API call
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/forgot-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      // Move to OTP verification
      navigate("/verify-otp", {
        state: { email },
      });
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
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
                Reset your
                <span className="text-indigo-400"> password.</span>
              </h1>

              <p className="mt-6 text-slate-300 text-base lg:text-lg leading-relaxed">
                Enter your email and we'll send a verification code to help you
                securely reset your password.
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-400">
            © 2026 RoleFit. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-6 sm:p-10 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">
            {/* Mobile Logo */}
            <div className="md:hidden mb-10">
              <NavigationLink
                to="/"
                className="text-2xl font-bold tracking-tight text-slate-900"
              >
                Role<span className="text-indigo-600">Fit</span>
              </NavigationLink>
            </div>

            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                Forgot your password?
              </h2>

              <p className="mt-3 text-slate-500 leading-relaxed">
                Enter your email address and we'll send a verification code to
                your Gmail.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-12 px-4 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              {/* Send OTP */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  "Send OTP"
                )}
              </button>
            </form>

            {/* Back to Login */}
            <div className="text-center mt-7">
              <NavigationLink
                to="/login"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                ← Back to sign in
              </NavigationLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
