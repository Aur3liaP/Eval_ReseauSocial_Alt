const EventRsvp = require("../models/eventRsvpRepository");
const Event = require("../models/eventRepository");


const getRsvp = async (req, res) => {
  try {
    const { eventId, userId } = req.params;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const rsvp = await EventRsvp.findByEventAndUser(eventId, userId);

    if (!rsvp) {
      return res.status(200).json(null);
    }

    res.status(200).json(rsvp);
  } catch (error) {
    console.error("Error fetching event details:", error);
    res.status(500).json({ error: "Server error" });
  }
};


const addRsvp = async (req, res) => {
  try {
    const { eventId } = req.params;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const rsvp = await EventRsvp.create(eventId, req.body);
    res.status(201).json(rsvp);
  } catch (error) {
    console.error("Error creating RSVP:", error);
    res.status(500).json({ error: "Server error" });
  }
};

const updateRsvp = async (req, res) => {
  try {
    const { eventId, id } = req.params;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const rsvp = await EventRsvp.update(id, eventId, req.body);
    res.status(201).json(rsvp);
  } catch (error) {
    console.error("Error creating RSVP:", error);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  getRsvp,
  addRsvp,
  updateRsvp,
};
