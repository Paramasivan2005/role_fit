import axios from "axios";
import ENV from "../config/env";

const API_URL = `${ENV.API_URL}/api/notifications`;

const notificationService = {
  getNotifications: async (page = 1, limit = 20) => {
    const response = await axios.get(API_URL, {
      params: { page, limit },
      withCredentials: true,
    });

    return response.data;
  },

  getUnreadCount: async () => {
    const response = await axios.get(`${API_URL}/unread-count`, {
      withCredentials: true,
    });

    return response.data;
  },

  markAsRead: async (id) => {
    const response = await axios.patch(
      `${API_URL}/${id}/read`,
      {},
      { withCredentials: true },
    );

    return response.data;
  },

  markAllAsRead: async () => {
    const response = await axios.patch(
      `${API_URL}/read-all`,
      {},
      { withCredentials: true },
    );

    return response.data;
  },
};

export default notificationService;