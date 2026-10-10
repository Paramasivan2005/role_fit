import React, { useRef, useState } from "react";
import {
  User,
  Mail,
  Camera,
  Lock,
  Bell,
  Palette,
  Shield,
  Trash2,
  Save,
  ChevronRight,
} from "lucide-react";

const Settings = () => {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "Paramasivan",
    email: "paramasivan@example.com",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    resumeUpdates: true,
    jobAlerts: false,
  });

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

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

  const handleSave = (e) => {
    e.preventDefault();

    console.log("Settings saved:", formData);
  };

  return (
    <div className="md:ml-18 lg:ml-64 min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">
            Settings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your account preferences and application settings.
          </p>
        </div>

        <div className="space-y-6">

          {/* Account Settings */}
          <section className="rounded-2xl border border-slate-200 bg-white">

            <div className="border-b border-slate-200 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                  <User
                    size={19}
                    className="text-blue-600"
                  />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Account
                  </h2>

                  <p className="text-sm text-slate-500">
                    Manage your account information.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSave}>

              <div className="space-y-6 px-6 py-6">

                {/* Profile Photo */}
                <div className="flex items-center gap-4">

                  <div className="relative">

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="group relative h-20 w-20 overflow-hidden rounded-full border border-slate-200 bg-slate-100"
                    >
                      {profileImage ? (
                        <img
                          src={profileImage}
                          alt="Profile"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <User
                            size={32}
                            className="text-slate-400"
                          />
                        </div>
                      )}

                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                        <Camera
                          size={20}
                          className="text-white"
                        />
                      </div>
                    </button>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Profile photo
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      JPG, PNG or WEBP. Max 5MB.
                    </p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      Change photo
                    </button>
                  </div>

                </div>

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
                      className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                      value={formData.email}
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-500"
                    />
                  </div>
                </div>

              </div>

              <div className="flex justify-end border-t border-slate-200 px-6 py-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>

            </form>
          </section>

          {/* Security */}
          <section className="rounded-2xl border border-slate-200 bg-white">

            <div className="flex items-center justify-between px-6 py-5">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
                  <Lock
                    size={19}
                    className="text-purple-600"
                  />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Security
                  </h2>

                  <p className="text-sm text-slate-500">
                    Manage your password and account security.
                  </p>
                </div>
              </div>

            </div>

            <div className="border-t border-slate-200">

              <button
                type="button"
                className="flex w-full items-center justify-between px-6 py-4 text-left transition hover:bg-slate-50"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Change Password
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Update your account password.
                  </p>
                </div>

                <ChevronRight
                  size={18}
                  className="text-slate-400"
                />
              </button>

            </div>
          </section>

          {/* Notifications */}
          <section className="rounded-2xl border border-slate-200 bg-white">

            <div className="border-b border-slate-200 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
                  <Bell
                    size={19}
                    className="text-orange-600"
                  />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Notifications
                  </h2>

                  <p className="text-sm text-slate-500">
                    Choose which notifications you want to receive.
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-100">

              {/* Email Notifications */}
              <div className="flex items-center justify-between px-6 py-5">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Email Notifications
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Receive important account updates through email.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) => ({
                      ...prev,
                      email: !prev.email,
                    }))
                  }
                  className={`relative h-6 w-11 rounded-full transition ${
                    notifications.email
                      ? "bg-blue-600"
                      : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications.email
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>

              {/* Resume Updates */}
              <div className="flex items-center justify-between px-6 py-5">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Resume Updates
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Get updates related to your resumes and ATS analysis.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) => ({
                      ...prev,
                      resumeUpdates: !prev.resumeUpdates,
                    }))
                  }
                  className={`relative h-6 w-11 rounded-full transition ${
                    notifications.resumeUpdates
                      ? "bg-blue-600"
                      : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications.resumeUpdates
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>

              {/* Job Alerts */}
              <div className="flex items-center justify-between px-6 py-5">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Job Alerts
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Receive notifications about relevant job opportunities.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) => ({
                      ...prev,
                      jobAlerts: !prev.jobAlerts,
                    }))
                  }
                  className={`relative h-6 w-11 rounded-full transition ${
                    notifications.jobAlerts
                      ? "bg-blue-600"
                      : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications.jobAlerts
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>

            </div>
          </section>

          {/* Appearance */}
          <section className="rounded-2xl border border-slate-200 bg-white">

            <div className="flex items-center justify-between px-6 py-5">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50">
                  <Palette
                    size={19}
                    className="text-pink-600"
                  />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Appearance
                  </h2>

                  <p className="text-sm text-slate-500">
                    Customize how RoleFit looks for you.
                  </p>
                </div>
              </div>

              <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500">
                <option>Light</option>
                <option>Dark</option>
                <option>System</option>
              </select>

            </div>
          </section>

          {/* Danger Zone */}
          <section className="rounded-2xl border border-red-200 bg-white">

            <div className="border-b border-red-100 px-6 py-5">

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">
                  <Shield
                    size={19}
                    className="text-red-600"
                  />
                </div>

                <div>
                  <h2 className="text-base font-semibold text-red-700">
                    Danger Zone
                  </h2>

                  <p className="text-sm text-slate-500">
                    Permanently delete your RoleFit account.
                  </p>
                </div>
              </div>

            </div>

            <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-sm font-medium text-slate-900">
                  Delete Account
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  This action cannot be undone.
                </p>
              </div>

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Account
              </button>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Settings;