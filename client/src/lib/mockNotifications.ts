import type {
  Notification,
  NotificationsApiResponse,
} from "../models/NotificationsModel";

export const mockNotificationsData: Notification[] = [
  {
    id: 1,
    type: "event_invite",
    title: "New Event Invitation",
    content: "You have been invited to 'Team Building Workshop'",
    priority: "medium",
    read: 0,
    created_at: "2025-10-01T11:55:50.000Z",
  },
  {
    id: 2,
    type: "share",
    title: "Shared Resource Update",
    content: "John Doe updated 'Project Proposal.docx'",
    priority: "high",
    read: 1,
    created_at: "2025-10-01T10:00:00.000Z",
  },
  {
    id: 3,
    type: "system",
    title: "System Alert",
    content: "Your storage space is almost full",
    priority: "high",
    read: 0,
    created_at: "2025-10-01T09:30:00.000Z",
  },
  {
    id: 4,
    type: "message",
    title: "Welcome",
    content: "Welcome to the platform!",
    priority: "low",
    read: 1,
    created_at: "2025-09-30T13:46:02.000Z",
  },
];

export const mockApiResponse: NotificationsApiResponse = {
  total: mockNotificationsData.length,
  unread: mockNotificationsData.filter((n) => n.read === 0).length,
  page: 1,
  limit: 10,
  data: mockNotificationsData,
};
