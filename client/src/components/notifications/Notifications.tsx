import type { Notification } from "../../models/NotificationsModel";
import { mockNotificationsData } from "../../lib/mockNotifications";

import BellNotificationsSVG from "../../assets/notifications/BellNotificationsSVG";
import ChevronSVG from "../../assets/svg/ChevronSVG";

import {formatTimeAgo} from "../../utils/FormatTimeAgo"
import {GetPriorityNotifications} from "../../utils/GetPriorityNotifications"
import {getNotificationIcon} from "../../utils/GetNotificationIcon"
import { useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotificationsData);

  const unreadCount = notifications.filter((notif) => notif.read === 0).length;

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notif) => ({ ...notif, read: 1 }))
    );
  };

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: 1 } : notif
      )
    );
  };

  return (
    <>
      <div className="container mx-auto max-w-2xl p-6">
        <div className="bg-white rounded-lg shadow">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="relative">
                <BellNotificationsSVG />

                {/* nombre de notifications non lues >0*/}
                {unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">{unreadCount}</span>
                  </div>
                )}
              </div>
              <h2 className="text-lg font-semibold text-gray-800">
                Notifications
              </h2>
            </div>


            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className={`text-sm transition-colors ${
                unreadCount === 0
                  ? "invisible"
                  : "text-blue-600 hover:text-blue-700"
              }`}
            >
              Mark all as read
            </button>
          </div>

          {/* --Notifications-- */}
          <div className="divide-y divide-gray-200">
              {notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500">No notifications to display.</div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 transition-colors ${
                    notif.read === 0 ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white rounded-full shadow-sm">
                      {getNotificationIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-medium text-gray-800">
                          {notif.title}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {formatTimeAgo(notif.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {notif.content}
                      </p>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${GetPriorityNotifications(
                            notif.priority
                          )}`}
                        >
                          {notif.priority} priority
                        </span>

                        {/* New si non lu */}
                        {notif.read === 0 && (
                          <span className="flex items-center gap-1 text-xs text-blue-600">
                            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                            New
                          </span>
                        )}
                      </div>
                    </div>

                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label={`Mark "${notif.title}" as read`}
                      >
                        <ChevronSVG/>
                      </button>
                      
                  </div>
                </div>
              ))
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default Notifications;
