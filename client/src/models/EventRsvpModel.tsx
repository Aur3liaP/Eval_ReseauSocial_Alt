export interface EventRsvp {
  event_id: number;
  user_id: number;
  status: "attending" | "maybe" | "declined";
  notes?: string;
  created_at: string;
  updated_at: string;
  user_name: string;
  user_email: string;
}

export interface EventRsvpApiResponse {
  data: EventRsvp;
}
