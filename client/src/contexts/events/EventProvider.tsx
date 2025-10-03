import useSWR from "swr";
import { EventContext, type EventContextType } from "./EventContext";
import type { EventsApiResponse, Event } from "../../models/EventModel";
import type { EventRsvpApiResponse } from "../../models/EventRsvpModel";
import fetcher from "../../utils/Fetcher";
import { mockEvents } from "../../lib/mockEvent";
import { extractDate, extractTime } from "../../utils/FormatDateTime";

interface EventProviderProps {
  children: React.ReactNode;
}

export function EventProvider({ children }: EventProviderProps) {
  const eventRoute = `${import.meta.env.VITE_API_URL}/api/v1/events`;

  // GET
  const { data, error, isLoading, mutate } = useSWR<EventsApiResponse>(
    eventRoute,
    fetcher,
  );

  const events = (Array.isArray(data) ? data : data?.data || mockEvents).map(
    (event) => ({
      ...event,
      start_date: extractDate(event.start_date),
      end_date: extractDate(event.end_date),
      start_time: extractTime(event.start_date),
      end_time: extractTime(event.end_date),
    }),
  );
  const total = Array.isArray(data)
    ? data.length
    : (data?.total ?? mockEvents.length);
  const isError = !!error;

  // POST
  const addEvent = async (eventData: Partial<Event>) => {
    try {
      await fetch(eventRoute, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
      });
      await mutate(undefined, { revalidate: true });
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
    notes?: string,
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

  // GET rsvp
  const getRsvp = async (eventId: number, userId: number) => {
    try {
      const res = await fetch(`${eventRoute}/${eventId}/rsvps/${userId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        throw new Error(`Failed to fetch RSVP: ${res.statusText}`);
      }

      const data: EventRsvpApiResponse = await res.json();
      return data.data; // tu récupères ton EventRsvp
    } catch (err) {
      console.error("Error fetching RSVP", err);
      return null;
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
    getRsvp,
    mutateEvents: mutate,
  };

  return (
    <EventContext.Provider value={value}>{children}</EventContext.Provider>
  );
}
