import LinkEventSVG from "../../assets/svg/events/LinkEventSVG";
import LocalisationEventSVG from "../../assets/svg/events/LocalisationEventSVG";
import { useState } from "react";

interface ModaleCreateEventProps {
  onClose: () => void; 
}

export default function ModaleCreateEvent({onClose} : ModaleCreateEventProps) {
  const [type, setType] = useState<"physical" | "online">("physical");

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-[600px] max-h-[90vh] overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">Create New Event</h3>
          <form className="space-y-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Title
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                value=""
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  value=""
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time
                </label>
                <input
                  type="time"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  value=""
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Type
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setType("physical")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    type === "physical"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <LocalisationEventSVG/>
                  Physical
                </button>
                <button
                  type="button"
                  onClick={() => setType("online")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    type === "online"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <LinkEventSVG/>
                  Online
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                placeholder="Venue"
                value=""
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Maximum Participants
              </label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                min="1"
                value="10"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-200 rounded"
                rows={3}
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Organizer
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                value=""
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
              >
                Create Event
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
