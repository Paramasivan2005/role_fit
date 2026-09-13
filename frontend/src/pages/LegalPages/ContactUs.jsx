import React, { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact form submitted:", formData);

    // Add your API / email service here
  };

  return (
    <div className="min-h-screen bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Have a question, feedback, or need help with RoleFit?
            We'd love to hear from you.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left Side */}
          <div className="rounded-2xl bg-gray-50 p-8">

            <h2 className="text-2xl font-semibold text-gray-900">
              Get in touch
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              Whether you have a question about our features, need help
              creating your resume, or want to share feedback, feel free
              to reach out.
            </p>

            <div className="mt-8 space-y-6">

              {/* Email */}
              <div>
                <h3 className="font-semibold text-gray-900">
                  Email
                </h3>

                <p className="mt-1 text-gray-600">
                  support@rolefit.com
                </p>
              </div>

              {/* Response */}
              <div>
                <h3 className="font-semibold text-gray-900">
                  Support
                </h3>

                <p className="mt-1 leading-6 text-gray-600">
                  We're here to help you with your resume and
                  job-search journey.
                </p>
              </div>

              {/* Feedback */}
              <div>
                <h3 className="font-semibold text-gray-900">
                  Feedback
                </h3>

                <p className="mt-1 leading-6 text-gray-600">
                  Have an idea to improve RoleFit? Send it to us.
                  Your feedback helps us build a better product.
                </p>
              </div>

            </div>
          </div>

          {/* Right Side - Form */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-lg bg-gray-900 px-5 py-3 font-medium text-white transition hover:bg-gray-800"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
