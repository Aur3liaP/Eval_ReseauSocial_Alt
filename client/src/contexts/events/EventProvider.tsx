import useSWR from "swr";
import { EventContext, type EventContextType } from "./EventContext";
import type { EventsApiResponse, Event } from "../../models/EventModel";
import fetcher from "../../utils/Fetcher";
import { mockEvents } from "../../lib/mockEvent";

interface EventProviderProps {
  children: React.ReactNode;
}

export function EventProvider({ children }: EventProviderProps) {
  const eventRoute = `${import.meta.env.VITE_API_URL}/api/v1/events`;

  // GET
  const { data, error, isLoading, mutate } = useSWR<EventsApiResponse>(
    eventRoute,
    fetcher
  );

  const events = data?.data || mockEvents;
  const total = data?.total ?? mockEvents.length;
  const isError = !!error;

  // POST
  const addEvent = async (eventData: Partial<Event>) => {
    try {
      await fetch(eventRoute, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
      });
      await mutate();
    } catch {
      console.warn("API down -> unable to create event");
    }
  };

  // PUT
  const updateEvent = async (id: number, eventData: Partial<Event>) => {
    try {
      await fetch(`${eventRoute}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
      });
      await mutate();
    } catch {
      console.warn("API down -> unable to update event");
    }
  };

  // POST Rsvp
  const addRsvp = async (
    userId: number,
    eventId: number,
    status: "attending" | "maybe" | "declined",
    notes?: string
  ) => {
    try {
      await fetch(`${eventRoute}/${eventId}/rsvps`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, eventId, status, notes }),
      });
      await mutate();
    } catch {
      console.warn("API down -> unable to add RSVP");
    }
  };

  const value: EventContextType = {
    events,
    total,
    isLoading,
    isError,
    error,
    addEvent,
    updateEvent,
    addRsvp,
    mutateEvents: mutate,
  };

  return (
    <EventContext.Provider value={value}>{children}</EventContext.Provider>
  );
}
