
import React, { useCallback, useEffect, useRef, useState } from "react";

import axios from "axios";
import { useNavigate } from "react-router-dom";

import { IoIosNotificationsOutline } from "react-icons/io";
import {
  IoSearch,
  IoPersonOutline,
  IoDocumentTextOutline,
  IoSettingsOutline,
  IoHelpCircleOutline,
  IoLogOutOutline,
} from "react-icons/io5";

import { LoaderCircle } from "lucide-react";

import { authClient } from "../../lib/auth-client";
import defaultUser from "../../assets/user.png";

// IMPORTANT: Change this path if your service file is located elsewhere.
import notificationService from "../../services/notification.service.js";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { IoIosNotificationsOutline } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";
import { IoHelpCircleOutline } from "react-icons/io5";
import { IoLogOutOutline } from "react-icons/io5";

import { authClient } from "../../lib/auth-client";
import { LoaderCircle } from "lucide-react";
import defaultUser from "../../assets/user.png";

import { useNavigate } from "react-router-dom";
import notificationService from "../../services/notification.service";

const ProfileNotify = () => {
  const navigate = useNavigate();

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  // Notification states
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const [readingId, setReadingId] = useState(null);

  // Profile states
  const [user, setUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  // ================= FETCH NOTIFICATIONS =================

  const fetchNotifications = useCallback(async (showLoader = false) => {
    try {
      if (showLoader) {
        setNotificationLoading(true);
      }

      const [notificationResponse, countResponse] = await Promise.all([
        notificationService.getNotifications(1, 20),
        notificationService.getUnreadCount(),
      ]);

      setNotifications(notificationResponse.data || []);
      setUnreadCount(countResponse.unreadCount || 0);
    } catch (error) {
      console.error("Fetch notifications error:", error);
    } finally {
      if (showLoader) {
        setNotificationLoading(false);
      }
    }
  }, []);

  // ================= FETCH USER PROFILE =================

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_API}/api/profile`,
          {
            withCredentials: true,
          },
        );

        if (response.data.success) {
          setUser(response.data.profile);
        }
      } catch (error) {
        console.error(
          "Fetch profile error:",
          error.response?.data || error.message,
        );
      } finally {
        setProfileLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // ================= INITIAL FETCH + AUTO REFRESH =================


  // Initial fetch + automatic refresh every 30 seconds

  useEffect(() => {
    fetchNotifications(true);

    const interval = window.setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => window.clearInterval(interval);
  }, [fetchNotifications]);

  // ================= OUTSIDE CLICK =================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // ================= SIGN OUT =================

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      await authClient.signOut();

      window.location.replace("/");
    } catch (error) {
      setIsSigningOut(false);
      console.error("Sign out failed:", error);
    }
  };

  // ================= DROPDOWN HANDLERS =================

  const handleNotification = () => {
    setIsNotificationOpen((prev) => !prev);
    setIsProfileOpen(false);

    if (willOpen) {
      fetchNotifications(true);
    }
  };

  // Profile dropdown
  const handleProfile = () => {
    setIsProfileOpen((prev) => !prev);
    setIsNotificationOpen(false);
  };

  // Mark individual notification as read
  const handleMarkAsRead = async (notification) => {
    if (!notification?.id) return;

    try {
      if (!notification.isRead) {
        setReadingId(notification.id);

        await notificationService.markAsRead(notification.id);

        setNotifications((prev) =>
          prev.map((item) =>
            item.id === notification.id
              ? { ...item, isRead: true }
              : item,
          ),
        );

        setUnreadCount((prev) => Math.max(0, prev - 1));
      }

      if (notification.link) {
        setIsNotificationOpen(false);
        navigate(notification.link);
      }
    } catch (error) {
      console.error("Mark notification as read failed:", error);
    } finally {
      setReadingId(null);
    }
  };

  // ================= MARK ALL AS READ =================

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0 || markingAll) return;

    try {
      setMarkingAll(true);

      await notificationService.markAllAsRead();

      setNotifications((prev) =>
        prev.map((item) => ({
          ...item,
          isRead: true,
        })),
      );

      setUnreadCount(0);
    } catch (error) {
      console.error("Mark all notifications failed:", error);
    } finally {
      setMarkingAll(false);
    }
  };

  // ================= FORMAT NOTIFICATION TIME =================

  const formatNotificationTime = (date) => {
    if (!date) return "";

    const notificationDate = new Date(date);

    if (Number.isNaN(notificationDate.getTime())) return "";

    const now = new Date();
    const diff = now - notificationDate;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    if (days < 7) return `${days} days ago`;

    return notificationDate.toLocaleDateString();
  };

  // ================= UI =================

  return (
    <div
      className="fixed top-0 right-0 left-0 lg:left-64 z-50
      flex justify-center border-b border-slate-200 bg-white shadow-sm"
    >
      <div className="w-full max-w-7xl flex items-center justify-between gap-3 px-3 sm:px-5 lg:px-8 py-3">
        {/* SEARCH */}

        <div className="relative flex-1 min-w-0">
          <IoSearch
            size={21}
            className="absolute left-2.5 top-1/2 -translate-y-1/2
            text-slate-400 pointer-events-none"
          />

          <input
            type="text"
            placeholder="Search Resumes, Jobs, Resources..."
            className="w-full max-w-2xl outline-none border border-slate-300
            focus:border-slate-400 focus:ring-2 focus:ring-slate-100
            duration-200 rounded-lg px-9 py-2.5 text-sm sm:text-base
            placeholder:text-slate-400"
          />
        </div>

        {/* NOTIFICATION + PROFILE */}

        <div className="flex items-center shrink-0">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* NOTIFICATIONS */}

            <div ref={notificationRef} className="relative">
              <button
                type="button"
                onClick={handleNotification}
                aria-label="Notifications"
                className="relative flex items-center justify-center
                w-9 h-9 rounded-full cursor-pointer text-slate-600
                hover:bg-slate-100 hover:text-slate-900
                active:scale-95 duration-200"
              >
                <IoIosNotificationsOutline size={27} />

                {unreadCount > 0 && (
                  <span
                    className="absolute top-1 right-1 w-2 h-2
                    rounded-full bg-red-500 border-2 border-white"
                  />
                )}
              </button>

              {/* NOTIFICATION DROPDOWN */}

              {isNotificationOpen && (
                <div
                  className="absolute -right-10 top-12 z-100
                  w-[min(20rem,calc(100vw-1.5rem))] sm:w-80
                  bg-white border border-slate-200 rounded-xl
                  shadow-xl overflow-hidden
                  animate-[notificationOpen_0.2s_ease-out]"
                >
                  {/* HEADER */}

                  <div
                    className="flex items-center justify-between
                  px-4 py-3 border-b border-slate-200"
                  >
                    <div>
                      <h3 className="font-medium text-slate-800">
                        Notifications
                      </h3>

                      {unreadCount > 0 && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {unreadCount} unread
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleMarkAllAsRead}
                      disabled={unreadCount === 0 || markingAll}
                      className="text-xs text-blue-600 hover:underline
                      cursor-pointer disabled:opacity-40
                      disabled:cursor-not-allowed"
                    >
                      {markingAll ? "Updating..." : "Mark all read"}
                    </button>
                  </div>

                  {/* NOTIFICATION LIST */}

                  <div className="max-h-72 overflow-y-auto">
                    {notificationLoading ? (
                      <div className="flex justify-center items-center py-8">
                        <LoaderCircle
                          size={22}
                          className="animate-spin text-blue-600"
                        />
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="text-center py-8 px-4">
                        <IoIosNotificationsOutline
                          size={32}
                          className="mx-auto text-slate-300 mb-2"
                        />

                        <p className="text-sm text-slate-600">
                          No notifications yet
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          You're all caught up!
                        </p>
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <button
                          key={notification.id}
                          type="button"
                          onClick={() => handleMarkAsRead(notification)}
                          disabled={readingId === notification.id}
                          className={`w-full flex gap-3 text-left px-4 py-3
                          border-b border-slate-100 hover:bg-slate-50
                          duration-150 ${
                            !notification.isRead ? "bg-blue-50/50" : ""
                          }`}
                        >
                          <div
                            className="shrink-0 w-8 h-8 rounded-full
                            bg-blue-50 flex items-center justify-center"
                          >
                            <IoIosNotificationsOutline
                              size={19}
                              className="text-blue-600"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-slate-800">
                                {notification.title}
                              </p>

                              {!notification.isRead && (
                                <span className="shrink-0 w-2 h-2 rounded-full bg-blue-600 mt-1.5" />
                              )}
                            </div>

                            <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>

                            <span className="text-[11px] text-slate-400 mt-1 block">
                              {formatNotificationTime(notification.createdAt)}
                            </span>
                          </div>

                          {readingId === notification.id && (
                            <LoaderCircle
                              size={16}
                              className="animate-spin text-blue-600 shrink-0"
                            />
                          )}
                        </button>
                      ))
                    )}
                  </div>

                  {/* FOOTER */}

                  <div
                    className="w-full py-2.5 text-center text-xs
                  text-slate-400 border-t border-slate-100"
                  >
                    Showing latest notifications
                  </div>
                </div>
              )}
            </div>

            {/* PROFILE */}

            <div ref={profileRef} className="relative top-1">
              <button
                type="button"
                onClick={handleProfile}
                aria-label="Profile menu"
                className="rounded-full cursor-pointer hover:ring-2
                hover:ring-slate-200 active:scale-95 duration-200"
              >
                <img
                  src={user?.image || defaultUser}
                  alt="profile"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = defaultUser;
                  }}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full
                  border border-slate-200 object-cover"
                />
              </button>

              {/* PROFILE DROPDOWN */}

              {isProfileOpen && (
                <div
                  className="absolute right-0 top-12 z-100
                  w-[min(18rem,calc(100vw-1.5rem))] sm:w-72
                  bg-white border border-slate-200 rounded-xl
                  shadow-xl overflow-hidden
                  animate-[notificationOpen_0.2s_ease-out]"
                >
                  {/* PROFILE HEADER */}

                  <div
                    className="flex items-center gap-3 px-4 py-4
                  border-b border-slate-200"
                  >
                    <img
                      src={user?.image || defaultUser}
                      alt="profile"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = defaultUser;
                      }}
                      className="w-11 h-11 rounded-full
                      border border-slate-200 object-cover"
                    />

                    <div className="min-w-0">
                      <h3 className="font-medium text-slate-800 truncate">
                        {profileLoading ? "Loading..." : user?.name || "User"}
                      </h3>

                      <p className="text-xs text-slate-500 truncate">
                        {user?.email || ""}
                      </p>
                    </div>
                  </div>

                  {/* PROFILE MENU */}


                  <div className="p-2">
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5
                      rounded-lg text-sm text-slate-700
                      hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoPersonOutline size={19} className="text-slate-500" />
                      <span>My Profile</span>
                    </button>

                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5
                      rounded-lg text-sm text-slate-700
                      hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoDocumentTextOutline
                        size={19}
                        className="text-slate-500"
                      />
                      <span>My Resumes</span>
                    </button>

                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5
                      rounded-lg text-sm text-slate-700
                      hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoSettingsOutline
                        size={19}
                        className="text-slate-500"
                      />
                      <span>Settings</span>
                    </button>
                  </div>

                  {/* HELP */}

                  <div className="border-t border-slate-200 p-2">
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5
                      rounded-lg text-sm text-slate-700
                      hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoHelpCircleOutline
                        size={19}
                        className="text-slate-500"
                      />
                      <span>Help & Support</span>
                    </button>
                  </div>

                  {/* LOGOUT */}

                  <div className="border-t border-slate-200 p-2">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                      className="w-full flex items-center gap-3 px-3 py-2.5
                      rounded-lg text-sm text-red-600
                      hover:bg-red-50 cursor-pointer duration-150
                      disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSigningOut ? (
                        <>
                          <LoaderCircle size={20} className="animate-spin" />
                          <span>Signing out...</span>
                        </>
                      ) : (
                        <>
                          <IoLogOutOutline size={20} />
                          <span>Sign Out</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileNotify;