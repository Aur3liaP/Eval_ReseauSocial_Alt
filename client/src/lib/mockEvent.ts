import type { Event } from "../models/EventModel";
import { mockResources } from "./mockResources";

export const mockEvents: Event[] = [
  {
    id: 1,
    title: "Team Building Workshop",
    description: "Annual team building event for all employees.",
    start_date: "2024-12-15",
    end_date: "2024-12-15",
    start_time: "14:00",
    end_time: "17:00",
    location: "Conference Room A",
    location_type: "PHYSICAL",
    max_participants: 30,
    current_participants: 22,
    status: "UPCOMING",
    creator_id: 1,
    resources: [mockResources[0], mockResources[1]],
  },
  {
    id: 2,
    title: "Project Review Meeting",
    description: "Q4 Project review meeting with stakeholders.",
    start_date: "2024-12-10",
    end_date: "2024-12-10",
    start_time: "10:00",
    end_time: "11:30",
    online_link: "https://meet.company.com/review",
    location_type: "ONLINE",
    max_participants: 15,
    current_participants: 8,
    status: "ONGOING",
    creator_id: 2,
    resources: [mockResources[2]],
  }
];