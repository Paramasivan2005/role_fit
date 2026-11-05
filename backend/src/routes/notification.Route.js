import express from "express";
import requireAuth from "../middleware/requireAuth.js";
import {
  fetchNotifications,
  fetchUnreadCount,
  markAsRead,
  markAllAsRead,
  removeNotification,
} from "../controllers/notification.Controller.js";

const router = express.Router();

// All notification routes require authentication
router.use(requireAuth);

// Fetch notifications
router.get("/", fetchNotifications);

// Get unread notification count
router.get("/unread-count", fetchUnreadCount);

// Mark all notifications as read
router.patch("/read-all", markAllAsRead);

// Mark a specific notification as read
router.patch("/:id/read", markAsRead);

// Delete a notification
router.delete("/:id", removeNotification);

export default router;
