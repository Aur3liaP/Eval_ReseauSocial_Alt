const EventRsvp = require("../models/eventRsvpRepository");
const Event = require("../models/AbstractRepository")

const addRsvp = async (req, res) => {
    try {
        const {eventId} = req.params;
        const event = await Event.findById(eventId);
        
        if (!event) {
          return res.status(404).json({ error: "Event not found"});
        }
        
        const rsvp = await EventRsvp.addRsvp(eventId, req.body);
        res.status(201).json(rsvp);
    } catch (error) {
        console.error("Error creating RSVP:", error);
        res.status(500).json({ error: "Server error" });
    }
}

const updateRsvp = async (req, res) => {
    try {
        const {eventId} = req.params;
        const event = await Event.findById(eventId);
        
        if (!event) {
          return res.status(404).json({ error: "Event not found"});
        }
        
        const rsvp = await EventRsvp.updateRsvp(eventId, req.body);
        res.status(201).json(rsvp);
    } catch (error) {
        console.error("Error creating RSVP:", error);
        res.status(500).json({ error: "Server error" });
    }
}

module.exports = {
    addRsvp, updateRsvp
}