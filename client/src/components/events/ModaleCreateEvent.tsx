import LinkEventSVG from "../../assets/svg/events/LinkEventSVG";
import LocalisationEventSVG from "../../assets/svg/events/LocalisationEventSVG";
import { useState } from "react";
import type { EventCreateInput } from "../../models/EventModel";

interface ModaleCreateEventProps {
  onClose: () => void;
  onCreateEvent: (newEventData: EventCreateInput) => Promise<void>;
}

/**
 * ModaleCreateEvent - Modale permettant de créer un nouvel événement.
 * @param {Object} props - Props du composant
 * @param {() => void} props.onClose - Callback appelé quand l'utilisateur ferme la modale.
 * @param {(newEventData: EventCreateInput) => Promise<void>} props.onCreateEvent - Callback appelé lors de la soumission du formulaire, reçoit les données saisies.
 * @example
 * <ModaleCreateEvent
 *   onClose={() => setShowCreateModal(false)}
 *   onCreateEvent={async (data) => {
 *     console.log("Nouvel event créé:", data);
 *   }}
 * />
 */

export default function ModaleCreateEvent({
  onClose,
  onCreateEvent,
}: ModaleCreateEventProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [locationType, setLocationType] = useState<
    "PHYSICAL" | "ONLINE" | "HYBRID"
  >("PHYSICAL");
  const [onlineLink, setOnlineLink] = useState("");
  const [maxParticipants, setMaxParticipants] = useState<number | "">("");

  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsLoading(true);

    // Petits validateurs qui matchent avec le back
    if (!title || !startDate || !endDate || !startTime || !endTime) {
      setFormError("Please fill in all required fields (Title, Dates, Times).");
      setIsLoading(false);
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setFormError("End date must be after start date.");
      setIsLoading(false);
      return;
    }
    // Validation des types de localisation
    if (
      (locationType === "ONLINE" || locationType === "HYBRID") &&
      !onlineLink
    ) {
      setFormError("Online link is required for online or hybrid events.");
      setIsLoading(false);
      return;
    }
    if (
      (locationType === "PHYSICAL" || locationType === "HYBRID") &&
      !location
    ) {
      setFormError("Location is required for physical or hybrid events.");
      setIsLoading(false);
      return;
    }

    const newEventData = {
      title,
      description: description || undefined,
      start_date: startDate,
      end_date: endDate,
      start_time: startTime,
      end_time: endTime,
      location:
        (locationType === "PHYSICAL" || locationType === "HYBRID") && location
          ? location
          : undefined,
      location_type: locationType,
      online_link:
        (locationType === "ONLINE" || locationType === "HYBRID") && onlineLink
          ? onlineLink
          : undefined,
      max_participants:
        maxParticipants !== "" ? Number(maxParticipants) : undefined,
    };

    try {
      await onCreateEvent(newEventData);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to create event.";
      setFormError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-[600px] max-h-[90vh] overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">Create New Event</h3>
          {formError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
              <strong className="font-bold">Error!</strong>{" "}
              <span className="block sm:inline">{formError}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Event Title
              </label>
              <input
                type="text"
                id="title"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="startDate"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="endDate"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="startTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Start Time
                </label>
                <input
                  type="time"
                  id="startTime"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="endTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  End Time
                </label>
                <input
                  type="time"
                  id="endTime"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  required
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
                  onClick={() => setLocationType("PHYSICAL")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    locationType === "PHYSICAL"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <LocalisationEventSVG />
                  Physical
                </button>
                <button
                  type="button"
                  onClick={() => setLocationType("ONLINE")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    locationType === "ONLINE"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <LinkEventSVG />
                  Online
                </button>
                <button
                  type="button"
                  onClick={() => setLocationType("HYBRID")}
                  className={`flex items-center gap-2 px-4 py-2 rounded ${
                    locationType === "HYBRID"
                      ? "bg-blue-100 text-blue-800 border-blue-200 border"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  <LocalisationEventSVG />
                  <LinkEventSVG />
                  Hybrid
                </button>
              </div>
            </div>

            {(locationType === "PHYSICAL" || locationType === "HYBRID") && (
              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  placeholder="Venue"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required={
                    locationType === "PHYSICAL" || locationType === "HYBRID"
                  }
                />
              </div>
            )}

            {(locationType === "ONLINE" || locationType === "HYBRID") && (
              <div>
                <label
                  htmlFor="onlineLink"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Online Link
                </label>
                <input
                  type="url"
                  id="onlineLink"
                  className="w-full px-3 py-2 border border-gray-200 rounded"
                  placeholder="https://meet.example.com/event"
                  value={onlineLink}
                  onChange={(e) => setOnlineLink(e.target.value)}
                  required={
                    locationType === "ONLINE" || locationType === "HYBRID"
                  }
                />
              </div>
            )}

            <div>
              <label
                htmlFor="maxParticipants"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Maximum Participants
              </label>
              <input
                type="number"
                id="maxParticipants"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                min="1"
                value={maxParticipants}
                onChange={(e) =>
                  setMaxParticipants(
                    e.target.value === "" ? "" : Number(e.target.value),
                  )
                }
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Description
              </label>
              <textarea
                id="description"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
            {/* l'organizer ça sera avec l'id du user ? */}
            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Organizer
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-200 rounded"
                value=""
              />
            </div> */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`px-4 py-2 text-sm text-white rounded ${isLoading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
                disabled={isLoading}
              >
                {isLoading ? "Creating..." : "Create Event"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
