const express = require("express")
const {allEvent, eventDetails, addEvent, updateEvent, deleteEvent} = require("../controllers/eventController.js");
const {addRsvp, updateRsvp} = require("../controllers/eventRsvpController.js");
const eventValidator = require("../middleware/eventValidator");
const eventRouter = express.Router()

eventRouter.get("/", allEvent);
eventRouter.get("/:id", eventDetails);
eventRouter.post("/", eventValidator, addEvent);
eventRouter.put("/:id", updateEvent);
eventRouter.delete("/:id", deleteEvent);
eventRouter.post("/:eventId/rsvps", eventValidator, addRsvp );
eventRouter.put("/:eventId/rsvps/:id", updateRsvp);

module.exports = eventRouter;