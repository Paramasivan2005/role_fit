import React, { useRef, useState } from "react";
import {
  Camera,
  Mail,
  MapPin,
  Phone,
  User,
  Calendar,
  ShieldCheck,
  Save,
} from "lucide-react";

const MyProfile = () => {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "Paramasivan",
    email: "paramasivan@example.com",
    phone: "",
    location: "",
  });

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setProfileImage(imageUrl);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Profile data:", formData);
  };

  return (
    <div className="md:ml-18 lg:ml-64 min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your personal information and profile settings.
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Profile Image Section */}
          <div className="border-b border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col items-center gap-5 sm:flex-row">

              <div className="relative">

                {/* Profile Image */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md"
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-100">
                      <User
                        size={48}
                        className="text-slate-400"
                      />
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                    <Camera
                      size={25}
                      className="text-white"
                    />
                  </div>
                </button>

                {/* Camera Button */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-white shadow-md transition hover:bg-blue-700"
                >
                  <Camera size={16} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-lg font-semibold text-slate-900">
                  Profile Photo
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Click your profile image to upload a new photo.
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  PNG, JPG or WEBP • Recommended 400×400px
                </p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <form onSubmit={handleSubmit}>

            <div className="p-6 sm:p-8">

              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Personal Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update your personal details.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-500 outline-none"
                    />
                  </div>

                  <p className="mt-1.5 text-xs text-slate-400">
                    Email address cannot be changed here.
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Location
                  </label>

                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder="City, Country"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="border-t border-slate-200 p-6 sm:p-8">

              <div className="mb-5">
                <h2 className="text-lg font-semibold text-slate-900">
                  Account Information
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                    <Calendar
                      size={19}
                      className="text-blue-600"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Member Since
                    </p>

                    <p className="text-sm font-medium text-slate-800">
                      September 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                    <ShieldCheck
                      size={19}
                      className="text-green-600"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Account Status
                    </p>

                    <p className="text-sm font-medium text-green-600">
                      Active
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end border-t border-slate-200 bg-slate-50 p-5">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;