import { createContext } from "react";
import type { KeyedMutator } from "swr";
import type {
  Notification,
  NotificationsApiResponse,
} from "../../models/NotificationsModel";

export interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  total: number;
  isLoading: boolean;
  isError: boolean;
  error: Error | undefined;
  markAsRead: (id: number) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  mutateNotifications: KeyedMutator<NotificationsApiResponse>;
}

export const NotificationContext = createContext<
  NotificationContextType | undefined
>(undefined);
