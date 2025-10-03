import { createContext } from "react";
import type { KeyedMutator } from "swr";
import type { Event, EventsApiResponse } from "../../models/EventModel";
import type { EventRsvp } from "../../models/EventRsvpModel";

export interface EventContextType {
  events: Event[];
  total: number;
  isLoading: boolean;
  isError: boolean;
  error: Error | undefined;
  addEvent: (eventData: Partial<Event>) => Promise<void>;
  updateEvent: (id: number, eventData: Partial<Event>) => Promise<void>;
  addRsvp: (
    userId: number,
    eventId: number,
    status: "attending" | "maybe" | "declined",
    notes?: string,
  ) => Promise<void>;
  getRsvp: (eventId: number, userId: number) => Promise<EventRsvp | null>;
  mutateEvents: KeyedMutator<EventsApiResponse>;
}

export const EventContext = createContext<EventContextType | undefined>(
  undefined,
);
