import { useState } from "react";
import CalendarEventSVG from "../../assets/svg/CalendarEventSVG";
import ClockEventSVG from "../../assets/svg/events/ClockEventSVG";
import LinkEventSVG from "../../assets/svg/events/LinkEventSVG";
import LocalisationEventSVG from "../../assets/svg/events/LocalisationEventSVG";
import PeopleEventSVG from "../../assets/svg/events/PeopleEventSVG";
import FileResourceSVG from "../../assets/svg/resources/FileResourceSVG";

import ModaleRsvp from "./ModaleRsvp";
import ModaleCreateEvent from "./ModaleCreateEvent";

import type { EventCreateInput } from "../../models/EventModel";
import { useEvents } from "../../hooks/useEvent";

function Events() {
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
  // ON va faker le user comme y a pas de connexion ;)
  const currentUserId = 1;

  // Context :
  const { events, isLoading, isError, addEvent, addRsvp } = useEvents();

  if (isLoading) {
    return <div className="p-4 text-center">Loading notifications...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-center">
        Failed to load notifications :( Try to reload !
      </div>
    );
  }

  // Modales :
  const handleOpenRsvpModal = (eventId: number) => {
    setSelectedEventId(eventId);
    setShowRsvpModal(true);
  };

  const handleRsvpAction = async (
    eventId: number,
    status: "attending" | "maybe" | "declined",
    notes?: string,
  ) => {
    try {
      await addRsvp(currentUserId, eventId, status, notes);
      setShowRsvpModal(false);
    } catch (err) {
      console.error("Error during RSVP action:", err);
    }
  };

  const handleCreateEventSubmit = async (newEventData: EventCreateInput) => {
    try {
      const eventToCreate = {
        ...newEventData,
        creator_id: currentUserId,
        status: "UPCOMING" as const,
      };
      await addEvent(eventToCreate);
      setShowCreateModal(false);
    } catch (err) {
      console.error("Error creating event:", err);
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-800">Events</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Create Event
          </button>
        </div>

        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    {event.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <CalendarEventSVG />
                      <span className="text-sm">{event.start_date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <ClockEventSVG />
                      <span className="text-sm">
                        {event.start_time} - {event.end_time}
                      </span>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <LocalisationEventSVG />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    )}
                    {event.online_link && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <LinkEventSVG />
                        <span className="text-sm">{event.online_link}</span>
                      </div>
                    )}
                    {event.max_participants && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <PeopleEventSVG />
                        <span className="text-sm">
                          Max {event.max_participants}
                        </span>
                      </div>
                    )}
                  </div>
                  {event.description && (
                    <p className="text-sm text-gray-600 mb-4">
                      {event.description}
                    </p>
                  )}

                  {event.resources && event.resources.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Resources
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {event.resources.map((resourceTitle, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                          >
                            <FileResourceSVG />
                            <span>{resourceTitle}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="ml-6">
                  <button
                    onClick={() => handleOpenRsvpModal(event.id)}
                    className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                  >
                    RSVP
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modales */}
      {showCreateModal && (
        <ModaleCreateEvent
          onClose={() => setShowCreateModal(false)}
          onCreateEvent={handleCreateEventSubmit}
        />
      )}
      {showRsvpModal && selectedEventId !== null && (
        <ModaleRsvp
          onClose={() => setShowRsvpModal(false)}
          eventId={selectedEventId}
          eventTitle={
            events.find((e) => e.id === selectedEventId)?.title || "Event"
          }
          onRsvp={handleRsvpAction}
          userId={currentUserId}
        />
      )}
    </>
  );
}

export default Events;
