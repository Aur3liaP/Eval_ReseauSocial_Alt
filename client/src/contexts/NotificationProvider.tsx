import React from "react";
import useSWR from "swr";
import {
  NotificationContext,
  type NotificationContextType,
} from "./NotificationContext";
import type { NotificationsApiResponse } from "../models/NotificationsModel";
import fetcher from "../utils/Fetcher";

interface NotificationProviderProps {
  children: React.ReactNode;
}

export function NotificationProvider({ children }: NotificationProviderProps) {
  const notificationRoute = "/api/notifications";

  const { data, error, isLoading, mutate } = useSWR<NotificationsApiResponse>(
    notificationRoute,
    fetcher
  );

  const notifications = data?.data || [];
  const unreadCount = data?.unread || 0;
  const total = data?.total || 0;
  const isError = !!error;

  const markAsRead = async (id: number) => {
    await fetch(`${notificationRoute}/${id}/read`, { method: "PUT" });
    await mutate();
  };

  const markAllAsRead = async () => {
    await fetch(`${notificationRoute}/read-all`, { method: "PUT" });
    await mutate();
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
