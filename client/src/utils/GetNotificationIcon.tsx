import AlertNotificationSVG from "../assets/notifications/AlertNotificationsSVG";
import BellNotificationsSVG from "../assets/notifications/BellNotificationsSVG";
import MessageNotificationSVG from "../assets/notifications/MessageNotificationSVG";
import CalendarEventSVG from "../assets/svg/events/CalendarEventSVG";
import FileResourceSVG from "../assets/svg/resources/FileResourceSVG";
import type { NotificationType } from "../models/NotificationsModel";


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
    default:
      return <BellNotificationsSVG />;
  }
};