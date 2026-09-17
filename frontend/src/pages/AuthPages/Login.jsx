import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import NavigationLink from "../../components/NavigationComponents/NavigationLink";
import ENV from "../../config/env";
import { authClient } from "../../lib/auth-client";
import { toast } from "react-toastify";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [googleLoading, setGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      if (error) {
        const message = error.message || "Invalid email or password.";

        setError(message);
        toast.error(message);
        return;
      }

      console.log("Login successful:", data);

      toast.success("Login successful!");

      setFormData({
        email: "",
        password: "",
      });

      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);

      const message = "Something went wrong during login.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  //  Google OAuth Login
  const handleGoogleLogin = async () => {
    try {
      setError("");
      setGoogleLoading(true);

      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${ENV.FRONTEND_URL}/dashboard`,
      });
    } catch (error) {
      console.error("Google login failed:", error);

      const message = "Google login failed. Please try again.";

      setError(message);
      toast.error(message);

      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side */}
        <div className="hidden md:flex bg-slate-900 text-white p-10 lg:p-14 flex-col justify-between">
          <div>
            {/* Logo */}
            <NavigationLink
              to="/"
              className="text-2xl font-bold tracking-tight"
            >
              Role<span className="text-indigo-400">Fit</span>
            </NavigationLink>

            <div className="mt-20">
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Build a resume that
                <span className="text-indigo-400"> fits the role.</span>
              </h1>

              <p className="mt-6 text-slate-300 text-base lg:text-lg leading-relaxed">
                Create ATS-friendly resumes tailored to your target job
                description and stand out from the competition.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 RoleFit. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-6 sm:p-10 lg:p-14">
          {/* Mobile Logo */}
          <div className="md:hidden mb-10">
            <NavigationLink
              to="/"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Role<span className="text-indigo-600">Fit</span>
            </NavigationLink>
          </div>

          <div className="max-w-md mx-auto">
            {/* Heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                Welcome back
              </h2>

              <p className="mt-2 text-slate-500">
                Sign in to continue to your RoleFit account.
              </p>
            </div>

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full h-12 flex cursor-pointer items-center justify-center gap-3 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:bg-slate-100 disabled:cursor-not-allowed transition duration-200 font-medium text-slate-700"
            >
              <FcGoogle size={21} />
              {googleLoading ? "Signing in..." : "Continue with Google"}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="h-px bg-slate-200 flex-1"></div>

              <span className="text-sm text-slate-400">OR</span>

              <div className="h-px bg-slate-200 flex-1"></div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-5 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-4 pr-16 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500 hover:text-slate-700"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {/* Forgot Password */}
                <div className="flex justify-end mt-2">
                  <NavigationLink
                    to="/forgot-password"
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition"
                  >
                    Forgot password?
                  </NavigationLink>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="cursor-pointer w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />

                <label
                  htmlFor="remember"
                  className="cursor-pointer text-sm text-slate-600"
                >
                  Remember me
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition duration-200"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>

            {/* Signup */}
            <p className="text-center text-sm text-slate-500 mt-8">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
