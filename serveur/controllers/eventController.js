const Event = require("../models/eventRepository.js");

const allEvent = async (req, res) => {
    try {
    const events = await Event.findAll();
    
    res.status(200).json(events);

    } catch (error) {
        console.error("Error fetching event :", error);
        res.status(500).json({ error: "Server error"});
    }
}

const eventDetails = async (req, res) => {
    try {
    const {id} = req.params;
    const event = await Event.findById(id);
    
    if (!event) {
      return res.status(404).json({ error: "Event not found"});
    }
    
    res.status(200).json(event);

    } catch (error) {
        console.error("Error fetching event details:", error);
        res.status(500).json({ error: "Server error"});
    }
}

const addEvent = async (req, res) => {
  try {
    const event = await EventRepository.create(req.body);

    res.status(201).json(event);

  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ error: "Server error" });
  }
}

const updateEvent = async (req, res) => {
    try {
        const {id} = req.params;
        const event = await Event.findById(id);
        
        if (!event) {
          return res.status(404).json({ error: "Event not found"});
        }
    
        const updatedEvent = await Event.update(id, req.body);
        res.status(200).json(updatedEvent);
    
    } catch (error) {
        console.error("Error updating Event :", error);
        res.status(500).json({ error: "Server error"});
    }
}

const deleteEvent = async (req, res) => {
    try {
        const {id} = req.params;
        const event = await Event.findById(id);
        
        if (!event) {
          return res.status(404).json({ error: "Event not found"});
        }
        
        await Event.delete(id);
        res.status(200).send();
   } catch (error) {
        console.error("Error deleting Event :", error);
        res.status(500).json({ error: "Server error"});
   }
}

module.exports = {
    allEvent, eventDetails, addEvent, updateEvent, deleteEvent
}