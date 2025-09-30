const express = require("express")
const {allNotification, notificationDetails, addNotification, updateNotification, deleteNotification} = require("../controllers/notificationController.js");

const notificationRouter = express.Router()

notificationRouter.get("/", allNotification);
notificationRouter.get("/:id", notificationDetails);
notificationRouter.post("/", addNotification);
notificationRouter.put("/:id", updateNotification);
notificationRouter.delete("/:id", deleteNotification);

module.exports = notificationRouter;
