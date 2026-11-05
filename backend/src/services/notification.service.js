import prisma from "../config/prisma.js";

// Create a notification
export const createNotification = async ({ userId, type, title, message, link = null }) => {
    if (!userId || !type || !title || !message) {
        throw new Error("Missing required notification fields.");
    }

    return await prisma.notification.create({
        data: { userId, type, title, message, link, },
    });
};

// Fetch notifications belonging to a user
export const getUserNotifications = async (userId, page = 1, limit = 20,) => {
    const skip = (page - 1) * limit;

    const [notifications, total] = await Promise.all([
        prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
            skip,
            take: limit,
        }),

        prisma.notification.count({
            where: { userId },
        }),
    ]);

    return {
        notifications,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Get unread notification count
export const getUnreadNotificationCount = async (userId) => {
    return await prisma.notification.count({
        where: {
            userId,
            isRead: false,
        },
    });
};

// Mark one notification as read
export const markNotificationAsRead = async (notificationId, userId) => {
    const result = await prisma.notification.updateMany({
        where: {
            id: notificationId,
            userId,
            isRead: false,
        },
        data: {
            isRead: true,
        },
    });

    return result.count;
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async (userId) => {
    const result = await prisma.notification.updateMany({
        where: {
            userId,
            isRead: false,
        },
        data: {
            isRead: true,
        },
    });

    return result.count;
};

// Delete a notification
export const deleteNotification = async (
    notificationId,
    userId,
) => {
    const result = await prisma.notification.deleteMany({
        where: {
            id: notificationId,
            userId,
        },
    });

    return result.count;
};