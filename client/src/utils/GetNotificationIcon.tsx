import AlertNotificationSVG from "../assets/svg/notifications/AlertNotificationsSVG";
import BellNotificationsSVG from "../assets/svg/BellNotificationsSVG";
import MessageNotificationSVG from "../assets/svg/notifications/MessageNotificationSVG";
import CalendarEventSVG from "../assets/svg/CalendarEventSVG";
import FileResourceSVG from "../assets/svg/resources/FileResourceSVG";
import type { NotificationType } from "../models/NotificationsModel";
import FriendNotificationSVG from "../assets/svg/notifications/FriendNotificationSVG";

/**
 * Retourne l'icône SVG correspondant au type de notification
 * @param type - Type de notification (event_invite, share, system, message, friend_request)
 * @returns Composant React JSX de l'icône appropriée
 * @example
 * getNotificationIcon('event_invite') // <CalendarEventSVG color="blue" />
 * getNotificationIcon('message') // <MessageNotificationSVG />
 */

export const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case "event_invite":
      return <CalendarEventSVG color="blue" />;
    case "share":
      return <FileResourceSVG color="green" />;
    case "system":
      return <AlertNotificationSVG />;
    case "message":
      return <MessageNotificationSVG />;
    case "friend_request":
      return <FriendNotificationSVG />;
    default:
      return <BellNotificationsSVG />;
  }
};
