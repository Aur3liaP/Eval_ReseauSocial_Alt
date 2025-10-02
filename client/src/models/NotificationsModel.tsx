export type NotificationType =
  | "message"
  | "friend_request"
  | "event_invite"
  | "group_invite"
  | "comment"
  | "like"
  | "share"
  | "mention"
  | "system";
export type NotificationPriority = "low" | "medium" | "high";

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  content: string;
  priority: NotificationPriority;
  read: 0 | 1;
  created_at: string;
}
export interface NotificationsApiResponse {
  total: number;
  unread: number;
  page: number;
  limit: number;
  data: Notification[];
}
