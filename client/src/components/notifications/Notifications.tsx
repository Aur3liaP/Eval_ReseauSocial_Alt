import AlertNotificationSVG from "../../assets/notifications/AlertNotificationsSVG";
import BellNotificationsSVG from "../../assets/notifications/BellNotificationsSVG";
import ArrowResourceSVG from "../../assets/svg/ChevronSVG";
import CalendarEventSVG from "../../assets/svg/events/CalendarEventSVG";
import FileResourceSVG from "../../assets/svg/resources/FileResourceSVG";

function Notifications() {
  return (
    <>
      <div className="container mx-auto max-w-2xl p-6">
        <div className="bg-white rounded-lg shadow">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="relative">
                <BellNotificationsSVG />

                {/* Affiche nombre de notifications non lues */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white">2</span>
                </div>
              </div>
              <h2 className="text-lg font-semibold text-gray-800">
                Notifications
              </h2>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
              Mark all as read
            </button>
          </div>

          {/* Affichage des notifications */}
          <div className="divide-y divide-gray-200">
            <div className="p-4 transition-colors bg-blue-50">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <CalendarEventSVG color="blue" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-gray-800">
                      New Event Invitation
                    </h4>
                    <span className="text-xs text-gray-500">
                      10 minutes ago
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    You have been invited to "Team Building Workshop"
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                      medium priority
                    </span>

                    {/* Si non lu :  */}
                    <span className="flex items-center gap-1 text-xs text-blue-600">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      New
                    </span>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowResourceSVG />
                </button>
              </div>
            </div>
            <div className="p-4 transition-colors ">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <FileResourceSVG color="green" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-gray-800">
                      Shared Resource Update
                    </h4>
                    <span className="text-xs text-gray-500">1 hours ago</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    John Doe updated "Project Proposal.docx"
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">
                      high priority
                    </span>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowResourceSVG />
                </button>
              </div>
            </div>
            <div className="p-4 transition-colors bg-blue-50">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <AlertNotificationSVG />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-gray-800">
                      System Alert
                    </h4>
                    <span className="text-xs text-gray-500">2 hours ago</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    Your storage space is almost full
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">
                      high priority
                    </span>
                    <span className="flex items-center gap-1 text-xs text-blue-600">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                      New
                    </span>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowResourceSVG />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Notifications;
