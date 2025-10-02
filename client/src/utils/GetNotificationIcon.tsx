import AlertNotificationSVG from "../assets/svg/notifications/AlertNotificationsSVG";
import BellNotificationsSVG from "../assets/svg/notifications/BellNotificationsSVG";
import MessageNotificationSVG from "../assets/svg/notifications/MessageNotificationSVG";
import CalendarEventSVG from "../assets/svg/events/CalendarEventSVG";
import FileResourceSVG from "../assets/svg/resources/FileResourceSVG";
import type { NotificationType } from "../models/NotificationsModel";
import FriendNotificationSVG from "../assets/svg/notifications/FriendNotificationSVG";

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
      return <FriendNotificationSVG/>
    default:
      return <BellNotificationsSVG />;
  }
};
