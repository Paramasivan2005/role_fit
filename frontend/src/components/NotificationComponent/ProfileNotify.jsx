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

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  // Fetch notifications from backend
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

  // Initial fetch + automatic refresh every 30 seconds
  useEffect(() => {
    fetchNotifications(true);

    const interval = window.setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => window.clearInterval(interval);
  }, [fetchNotifications]);

  // Outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      // Notification outside click
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
      }

      // Profile outside click
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Sign out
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

  // Notification dropdown
  const handleNotification = () => {
    const willOpen = !isNotificationOpen;

    setIsNotificationOpen(willOpen);

    // Close profile when notification opens
    setIsProfileOpen(false);

    if (willOpen) {
      fetchNotifications(true);
    }
  };

  // Profile dropdown
  const handleProfile = () => {
    setIsProfileOpen((prev) => !prev);

    // Close notification when profile opens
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

      // Navigate if notification has a link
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

  // Mark all notifications as read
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

  // Format notification time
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

  return (
    <div
      className="fixed
    top-0
    right-0
    left-0
    lg:left-64
    z-50
    flex
    justify-center
    border-b
    border-slate-200
    bg-white
    shadow-sm"
    >
      <div className="w-full max-w-7xl flex items-center justify-between gap-3 px-3 sm:px-5 lg:px-8 py-3">
        {/* ================= SEARCH ================= */}
        <div className="relative flex-1 min-w-0">
          <IoSearch
            size={21}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

          <input
            type="text"
            placeholder="Search Resumes, Jobs, Resources..."
            className="w-full max-w-2xl outline-none border border-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 duration-200 rounded-lg px-9 py-2.5 text-sm sm:text-base placeholder:text-slate-400"
          />
        </div>

        {/* ================= NOTIFICATION + PROFILE ================= */}
        <div className="flex items-center shrink-0">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* ================= NOTIFICATION ================= */}
            <div ref={notificationRef} className="relative">
              <button
                type="button"
                onClick={handleNotification}
                className="relative flex items-center justify-center w-9 h-9 rounded-full cursor-pointer text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:scale-95 duration-200"
              >
                <IoIosNotificationsOutline size={27} />

                {/* Unread Notification Count */}
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-semibold border-2 border-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {/* ================= NOTIFICATION DROPDOWN ================= */}
              {isNotificationOpen && (
                <div className="absolute -right-10 top-12 z-[100] w-[min(20rem,calc(100vw-1.5rem))] sm:w-80 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-[notificationOpen_0.2s_ease-out]">
                  {/* Notification Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                    <div>
                      <h3 className="font-medium text-slate-800">
                        Notifications
                      </h3>

                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {unreadCount} unread
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleMarkAllAsRead}
                      disabled={unreadCount === 0 || markingAll}
                      className="text-xs text-blue-600 hover:underline cursor-pointer disabled:text-slate-400 disabled:cursor-not-allowed"
                    >
                      {markingAll ? "Marking..." : "Mark all read"}
                    </button>
                  </div>

                  {/* Notification List */}
                  <div className="max-h-72 overflow-y-auto">
                    {notificationLoading ? (
                      <div className="flex flex-col items-center justify-center py-8">
                        <LoaderCircle
                          size={22}
                          className="animate-spin text-blue-600"
                        />
                        <p className="text-xs text-slate-400 mt-2">
                          Loading notifications...
                        </p>
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8">
                        <IoIosNotificationsOutline
                          size={32}
                          className="text-slate-300"
                        />
                        <p className="text-sm text-slate-500 mt-2">
                          No notifications yet
                        </p>
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <button
                          key={notification.id}
                          type="button"
                          onClick={() => handleMarkAsRead(notification)}
                          disabled={readingId === notification.id}
                          className={`w-full text-left flex gap-3 px-4 py-3 border-b border-slate-100 hover:bg-slate-50 cursor-pointer duration-150 ${
                            notification.isRead ? "bg-white" : "bg-blue-50/60"
                          }`}
                        >
                          <div
                            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                              notification.isRead
                                ? "bg-slate-100"
                                : "bg-blue-50"
                            }`}
                          >
                            <IoIosNotificationsOutline
                              size={19}
                              className={
                                notification.isRead
                                  ? "text-slate-500"
                                  : "text-blue-600"
                              }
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
                        </button>
                      ))
                    )}
                  </div>

                  {/* Notification Footer */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotificationOpen(false);
                      navigate("/notifications");
                    }}
                    className="w-full py-2.5 text-sm text-blue-600 hover:bg-slate-50 cursor-pointer duration-150"
                  >
                    View all notifications
                  </button>
                </div>
              )}
            </div>

            {/* ================= PROFILE ================= */}
            <div ref={profileRef} className="relative top-1">
              <button
                type="button"
                onClick={handleProfile}
                className="rounded-full cursor-pointer hover:ring-2 hover:ring-slate-200 active:scale-95 duration-200"
              >
                <img
                  src={defaultUser}
                  alt="profile"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 p-1"
                />
              </button>

              {/* ================= PROFILE DROPDOWN ================= */}
              {isProfileOpen && (
                <div className="absolute right-0 top-12 z-[100] w-[min(18rem,calc(100vw-1.5rem))] sm:w-72 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-[notificationOpen_0.2s_ease-out]">
                  {/* Profile Header */}
                  <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200">
                    <img
                      src={defaultUser}
                      alt="profile"
                      className="w-11 h-11 rounded-full border border-slate-200 p-1"
                    />

                    <div className="min-w-0">
                      <h3 className="font-medium text-slate-800 truncate">
                        Paramasivan
                      </h3>

                      <p className="text-xs text-slate-500 truncate">
                        paramasivan@gmail.com
                      </p>
                    </div>
                  </div>

                  {/* Profile Menu */}
                  <div className="p-2">
                    {/* My Profile */}
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoPersonOutline size={19} className="text-slate-500" />
                      <span>My Profile</span>
                    </button>

                    {/* My Resumes */}
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoDocumentTextOutline
                        size={19}
                        className="text-slate-500"
                      />
                      <span>My Resumes</span>
                    </button>

                    {/* Settings */}
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoSettingsOutline
                        size={19}
                        className="text-slate-500"
                      />
                      <span>Settings</span>
                    </button>
                  </div>

                  {/* Help */}
                  <div className="border-t border-slate-200 p-2">
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-50 cursor-pointer duration-150"
                    >
                      <IoHelpCircleOutline
                        size={19}
                        className="text-slate-500"
                      />
                      <span>Help & Support</span>
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-slate-200 p-2">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 cursor-pointer duration-150 disabled:cursor-not-allowed disabled:opacity-60"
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