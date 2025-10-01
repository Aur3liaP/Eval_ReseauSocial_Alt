const Event = require("../models/eventRsvpRepository");

const addRsvp = async (req, res) => {
    try {
        const {eventId} = req.params;
        const event = await Event.findById(eventId);
        
        if (!event) {
          return res.status(404).json({ error: "Event not found"});
        }
        
        const rsvp = await EventRepository.addRsvp(eventId, req.body);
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
        
        const rsvp = await EventRepository.updateRsvp(eventId, req.body);
        res.status(201).json(rsvp);
    } catch (error) {
        console.error("Error creating RSVP:", error);
        res.status(500).json({ error: "Server error" });
    }
}

module.exports = {
    addRsvp, updateRsvp
}