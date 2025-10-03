import React from "react";
import useSWR from "swr";
import {
  NotificationContext,
  type NotificationContextType,
} from "./NotificationContext";
import type { NotificationsApiResponse } from "../../models/NotificationsModel";
import fetcher from "../../utils/Fetcher";
import { mockNotificationsData } from "../../lib/mockNotifications";

interface NotificationProviderProps {
  children: React.ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const notificationRoute = `${
    import.meta.env.VITE_API_URL
  }/api/v1/notifications`;

  // GET
  const { data, error, isLoading, mutate } = useSWR<NotificationsApiResponse>(
    notificationRoute,
    fetcher,
  );

  const notifications = data?.data || mockNotificationsData;
  const unreadCount =
    data?.unread ?? mockNotificationsData.filter((n) => n.read === 0).length;
  const total = data?.total || mockNotificationsData.length;
  const isError = !!error;

  // PUT
  const markAsRead = async (id: number) => {
    try {
      await fetch(`${notificationRoute}/${id}/read`, { method: "PUT" });
      await mutate();
    } catch {
      console.warn("API down -> using mockDatas");
    }
  };

  const markAllAsRead = async () => {
    try {
      const unreadIds = notifications
        .filter((n) => n.read === 0)
        .map((n) => n.id);
      await Promise.all(
        unreadIds.map((id) =>
          fetch(`${notificationRoute}/${id}/read`, { method: "PUT" }),
        ),
      );
      await mutate();
    } catch {
      console.warn("API down -> using mockDatas");
    }
  };

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    total,
    isLoading,
    isError,
    error,
    markAsRead,
    markAllAsRead,
    mutateNotifications: mutate,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}
