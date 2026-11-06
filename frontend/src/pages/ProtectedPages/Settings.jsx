import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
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

  const API_URL = import.meta.env.VITE_BACKEND_API;

  // Profile states
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // Notification states - unchanged
  const [notifications, setNotifications] = useState({
    email: true,
    resumeUpdates: true,
    jobAlerts: false,
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const DELETE_CONFIRMATION_TEXT = "delete my account";

  // ================= FETCH PROFILE =================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/profile`, {
          withCredentials: true,
        });

        if (response.data.success) {
          const user = response.data.profile;

          setProfile(user);

          setFormData({
            name: user.name || "",
            email: user.email || "",
          });
        }
      } catch (error) {
        console.error(
          "Fetch profile error:",
          error.response?.data || error.message,
        );

        setSaveError("Unable to load profile information.");
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ================= IMAGE PREVIEW =================

  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl(null);
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);

    setPreviewUrl(imageUrl);

    return () => {
      URL.revokeObjectURL(imageUrl);
    };
  }, [selectedImage]);

  // ================= IMAGE CHANGE =================

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setSaveError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setSaveError("Image size must not exceed 2 MB.");
      e.target.value = "";
      return;
    }

    setSaveError("");
    setSaveMessage("");
    setSelectedImage(file);
  };

  // ================= FORM CHANGE =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaveError("");
    setSaveMessage("");
  };

  // ================= SAVE PROFILE =================

  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setSaveError("Full name is required.");
      return;
    }

    try {
      setSaving(true);
      setSaveError("");
      setSaveMessage("");

      // Step 1: Update profile name
      const profileResponse = await axios.put(
        `${API_URL}/api/profile`,
        {
          name: formData.name.trim(),
        },
        {
          withCredentials: true,
        },
      );

      if (!profileResponse.data.success) {
        throw new Error("Unable to update profile.");
      }

      let updatedProfile = profileResponse.data.profile;

      // Step 2: Upload profile image if selected
      if (selectedImage) {
        const imageFormData = new FormData();

        imageFormData.append("image", selectedImage);

        const imageResponse = await axios.post(
          `${API_URL}/api/profile/image`,
          imageFormData,
          {
            withCredentials: true,
          },
        );

        if (!imageResponse.data.success) {
          throw new Error("Profile image upload failed.");
        }

        updatedProfile = imageResponse.data.profile;
      }

      // Step 3: Update frontend state
      setProfile(updatedProfile);

      setFormData({
        name: updatedProfile.name || "",
        email: updatedProfile.email || "",
      });

      setSelectedImage(null);

      setSaveMessage("Profile updated successfully!");
    } catch (error) {
      console.error(
        "Save profile error:",
        error.response?.data || error.message,
      );

      setSaveError(
        error.response?.data?.message ||
          error.message ||
          "Unable to save profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmation !== DELETE_CONFIRMATION_TEXT) {
      setDeleteError("Please type the confirmation text correctly.");
      return;
    }

    try {
      setDeleting(true);
      setDeleteError("");

      // Requires a DELETE /api/profile backend endpoint.
      const response = await axios.delete(`${API_URL}/api/profile`, {
        withCredentials: true,
      });

      if (response.data.success) {
        // Redirect after successful account deletion.
        window.location.href = "/";
      } else {
        setDeleteError(
          response.data.message || "Unable to delete your account.",
        );
      }
    } catch (error) {
      console.error(
        "Delete account error:",
        error.response?.data || error.message,
      );

      setDeleteError(
        error.response?.data?.message || "Unable to delete your account.",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="md:ml-18 lg:ml-64 min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>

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
                  <User size={19} className="text-blue-600" />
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
                      disabled={profileLoading || saving}
                      className="group relative h-20 w-20 overflow-hidden rounded-full border border-slate-200 bg-slate-100"
                    >
                      {previewUrl || profile?.image ? (
                        <img
                          src={previewUrl || profile.image}
                          alt="Profile"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <User size={32} className="text-slate-400" />
                        </div>
                      )}

                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100">
                        <Camera size={20} className="text-white" />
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
                      JPG, PNG or WEBP. Max 2 MB.
                    </p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={saving}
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
                      disabled={profileLoading || saving}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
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

              <div className="border-t border-slate-200 px-6 py-4">
                {saveError && (
                  <p className="mb-3 text-sm text-red-600">{saveError}</p>
                )}

                {saveMessage && (
                  <p className="mb-3 text-sm text-green-600">{saveMessage}</p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving || profileLoading}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Save size={16} />

                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </form>
          </section>

          {/* Security */}
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
                  <Lock size={19} className="text-purple-600" />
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

                <ChevronRight size={18} className="text-slate-400" />
              </button>
            </div>
          </section>

          {/* Notifications */}
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
                  <Bell size={19} className="text-orange-600" />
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
                    notifications.email ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications.email ? "left-6" : "left-1"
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
                    notifications.resumeUpdates ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications.resumeUpdates ? "left-6" : "left-1"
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
                    notifications.jobAlerts ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications.jobAlerts ? "left-6" : "left-1"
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
                  <Palette size={19} className="text-pink-600" />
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
                  <Shield size={19} className="text-red-600" />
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
                onClick={() => {
                  setDeleteConfirmation("");
                  setDeleteError("");
                  setShowDeleteModal(true);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Account
              </button>
            </div>
          </section>
        </div>
      </div>
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            {/* Header */}
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <Trash2 size={22} className="text-red-600" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Delete Account
                </h2>
                <p className="text-sm text-red-600">
                  This action is permanent.
                </p>
              </div>
            </div>

            {/* Warning */}
            <p className="mb-4 text-sm leading-6 text-slate-600">
              Are you sure you want to permanently delete your RoleFit account?
              Your account and associated data may be permanently removed.
            </p>

            {/* Confirmation instruction */}
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Type{" "}
              <span className="font-bold text-red-600">delete my account</span>{" "}
              to confirm.
            </label>

            <input
              type="text"
              value={deleteConfirmation}
              onChange={(e) => {
                setDeleteConfirmation(e.target.value);
                setDeleteError("");
              }}
              placeholder="delete my account"
              disabled={deleting}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:bg-slate-50"
            />

            {/* Error */}
            {deleteError && (
              <p className="mt-2 text-sm text-red-600">{deleteError}</p>
            )}

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmation("");
                  setDeleteError("");
                }}
                disabled={deleting}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={
                  deleteConfirmation !== DELETE_CONFIRMATION_TEXT || deleting
                }
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {deleting ? "Deleting..." : "Permanently Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
