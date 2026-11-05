import { getUserNotifications, getUnreadNotificationCount, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification } from "../services/notification.service.js";
import logger from "../config/logger.js";

// GET /api/notifications
export const fetchNotifications = async (req, res) => {
    try {
        const userId = req.user.id;

        const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
        const limit = Math.min(
            50,
            Math.max(1, Number.parseInt(req.query.limit, 10) || 20),
        );

        const result = await getUserNotifications(userId, page, limit);

        return res.status(200).json({
            success: true,
            message: "Notifications fetched successfully.",
            data: result.notifications,
            pagination: result.pagination,
        });
    } catch (error) {
        logger.error("Fetch notifications error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch notifications.",
        });
    }
};

// GET /api/notifications/unread-count
export const fetchUnreadCount = async (req, res) => {
    try {
        const count = await getUnreadNotificationCount(req.user.id);

        return res.status(200).json({
            success: true,
            unreadCount: count,
        });
    } catch (error) {
        logger.error("Fetch unread count error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch unread notification count.",
        });
    }
};

// PATCH /api/notifications/:id/read
export const markAsRead = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Notification ID is required.",
            });
        }

        const updatedCount = await markNotificationAsRead(
            id,
            req.user.id,
        );

        if (updatedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Notification not found or already read.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification marked as read.",
        });
    } catch (error) {
        logger.error("Mark notification as read error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to mark notification as read.",
        });
    }
};

// PATCH /api/notifications/read-all
export const markAllAsRead = async (req, res) => {
    try {
        const updatedCount = await markAllNotificationsAsRead(req.user.id);

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read.",
            updatedCount,
        });
    } catch (error) {
        logger.error("Mark all notifications as read error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to mark all notifications as read.",
        });
    }
};

// DELETE /api/notifications/:id
export const removeNotification = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Notification ID is required.",
            });
        }

        const deletedCount = await deleteNotification(id, req.user.id);

        if (deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Notification not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification deleted successfully.",
        });
    } catch (error) {
        logger.error("Delete notification error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete notification.",
        });
    }
};