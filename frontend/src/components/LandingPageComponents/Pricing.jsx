import React from "react";
import { FaCheck } from "react-icons/fa";

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started",
    features: [
      "1 Resume",
      "Basic Templates",
      "Basic ATS Check",
      "PDF Download",
    ],
    button: "Get Started",
  },
  {
    name: "Starter",
    price: "$9",
    description: "For students and beginners",
    features: [
      "5 Resumes",
      "Premium Templates",
      "ATS Optimization",
      "AI Resume Suggestions",
    ],
    button: "Choose Starter",
  },
  {
    name: "Professional",
    price: "$19",
    description: "For serious job seekers",
    features: [
      "Unlimited Resumes",
      "All Premium Templates",
      "Advanced ATS Analysis",
      "AI Resume Tailoring",
      "Job Description Matching",
    ],
    button: "Choose Professional",
    popular: true,
  },
  {
    name: "Career Pro",
    price: "$39",
    description: "For maximum career support",
    features: [
      "Everything in Professional",
      "Unlimited AI Tailoring",
      "Advanced Job Matching",
      "Priority Support",
      "Career Insights",
    ],
    button: "Choose Career Pro",
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="my-20 w-9/10 mx-auto scroll-mt-24">
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-blue-600 font-semibold outfit">Simple Pricing</p>

        <h2 className="outfit text-4xl md:text-5xl  text-black/90 mt-2">
          Choose the Plan That Fits You
        </h2>

        <p className="montserrat text-slate-600 mt-4 max-w-2xl mx-auto">
          Start for free and upgrade when you need more powerful tools to build
          and optimize your resume.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative p-6 rounded-xl border flex flex-col transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl
              ${
                plan.popular
                  ? "border-blue-600 shadow-xl"
                  : "border-slate-200 shadow-sm hover:border-slate-900"
              }
            `}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                Most Popular
              </span>
            )}

            {/* Plan Name */}
            <h3 className="outfit text-2xl font-semibold text-black/90">
              {plan.name}
            </h3>

            {/* Description */}
            <p className="montserrat text-sm text-slate-500 mt-2">
              {plan.description}
            </p>

            {/* Price */}
            <div className="mt-6">
              <span className="outfit text-4xl font-bold text-black/90">
                {plan.price}
              </span>

              {plan.price !== "$0" && (
                <span className="text-slate-500 text-sm">/month</span>
              )}
            </div>

            {/* Button */}
            <button
              className={`mt-6 w-full py-3 rounded-md font-medium arimo
                ${
                  plan.popular
                    ? "bg-blue-600 text-white hover:cursor-pointer"
                    : "border border-slate-800 text-black hover:bg-slate-900 hover:cursor-pointer hover:text-white"
                }
                transition-all duration-300
              `}
            >
              {plan.button}
            </button>

            {/* Features */}
            <div className="mt-7">
              <p className="outfit font-semibold text-black/90 mb-4">
                What's included
              </p>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <div className="mt-1">
                      <FaCheck className="text-blue-600 text-xs" />
                    </div>

                    <p className="montserrat text-sm text-slate-600">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
