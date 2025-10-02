export interface Event {
  id: number;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  start_time: string;
  end_time: string;
  location?: string;
  location_type?: "PHYSICAL" | "ONLINE" | "HYBRID";
  online_link?: string;
  max_participants?: number;
  current_participants: number;
  status: "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";
  creator_id: number;
  group_id?: number;
  resources : string[];
}

export interface EventsApiResponse {
  data: Event[];
  total: number;
}

export interface EventCreateInput {
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  start_time: string;
  end_time: string;
  location?: string;
  location_type: "PHYSICAL" | "ONLINE" | "HYBRID";
  online_link?: string;
  max_participants?: number;
}
