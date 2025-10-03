import type { NotificationPriority } from "../models/NotificationsModel";

/**
 * Retourne les classes CSS Tailwind pour styliser une notification selon sa priorité
 * @param priority - Niveau de priorité (high, medium, low)
 * @returns Classes CSS pour le fond et le texte
 * @example
 * GetPriorityNotifications('high') // 'bg-red-100 text-red-800'
 * GetPriorityNotifications('medium') // 'bg-yellow-100 text-yellow-800'
 */

export const GetPriorityNotifications = (priority: NotificationPriority) => {
  switch (priority) {
    case "high":
      return "bg-red-100 text-red-800";
    case "medium":
      return "bg-yellow-100 text-yellow-800";
    case "low":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
};
