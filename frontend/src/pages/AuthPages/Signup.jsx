import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import NavigationLink from "../../components/NavigationComponents/NavigationLink";
import ENV from "../../config/env";
import { authClient } from "../../lib/auth-client";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!acceptedTerms) {
      toast.error("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsSigningUp(true);

    try {
      const { data, error } = await authClient.signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      if (error) {
        toast.error(error.message || "Signup failed");
        return;
      }

      toast.success("Account created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/dashboard");
    } catch (error) {
      console.error("Signup failed:", error);

      toast.error(
        error.response?.data?.message || "Signup failed. Please try again.",
      );
    } finally {
      setIsSigningUp(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (!acceptedTerms) {
      toast.error("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setIsGoogleSigningIn(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${ENV.FRONTEND_URL}/dashboard`,
      });
    } catch (error) {
      console.error("Google signup failed:", error);
      toast.error("Google signup failed. Please try again.");
      setIsGoogleSigningIn(false);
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
                Your career.
                <br />
                <span className="text-indigo-400">Your perfect fit.</span>
              </h1>

              <p className="mt-6 text-slate-300 text-base lg:text-lg leading-relaxed">
                Create professional, ATS-friendly resumes tailored specifically
                to the roles you want.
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
          <div className="md:hidden mb-8">
            <NavigationLink
              to="/"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Role<span className="text-indigo-600">Fit</span>
            </NavigationLink>
          </div>

          <div className="max-w-md mx-auto">
            {/* Heading */}
            <div className="mb-7">
              <h2 className="text-3xl font-bold text-slate-900">
                Create your account
              </h2>

              <p className="mt-2 text-slate-500">
                Start building resumes that fit the role.
              </p>
            </div>

            {/* Google Signup */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={isGoogleSigningIn || isSigningUp}
              className="w-full h-12 flex cursor-pointer items-center justify-center gap-3 border border-slate-300 rounded-lg hover:bg-slate-50 transition duration-200 font-medium text-slate-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isGoogleSigningIn ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
                  Signing in...
                </>
              ) : (
                <>
                  <FcGoogle size={21} />
                  Continue with Google
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="h-px bg-slate-200 flex-1" />

              <span className="text-sm text-slate-400">OR</span>

              <div className="h-px bg-slate-200 flex-1" />
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Full name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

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
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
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
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    minLength={8}
                    className="w-full h-12 px-4 pr-16 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500 hover:text-slate-700"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  id="terms"
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  required
                  className="cursor-pointer mt-1 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />

                <label
                  htmlFor="terms"
                  className="text-sm text-slate-600 leading-5"
                >
                  I agree to the{" "}
                  <NavigationLink
                    to="/term-conditions"
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    Terms of Service
                  </NavigationLink>{" "}
                  and{" "}
                  <NavigationLink
                    to="/privacy-policy"
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    Privacy Policy
                  </NavigationLink>
                  .
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSigningUp || isGoogleSigningIn}
                className="cursor-pointer w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSigningUp ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-300 border-t-white" />
                    Creating account...
                  </>
                ) : (
                  "Create account"
                )}
              </button>
            </form>

            {/* Login */}
            <p className="text-center text-sm text-slate-500 mt-7">
              Already have an account?{" "}
              <NavigationLink
                to="/login"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Sign in
              </NavigationLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
