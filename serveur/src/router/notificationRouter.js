const express = require("express");
const {
  allNotification,
  notificationDetails,
  addNotification,
  updateNotification,
  deleteNotification,
} = require("../controllers/notificationController.js");
const notificationValidator = require("../middleware/notificationValidator.js");
const notificationRouter = express.Router();

notificationRouter.get("/", allNotification);
notificationRouter.get("/:id", notificationDetails);
notificationRouter.post("/", notificationValidator, addNotification);
notificationRouter.put("/:id/read", updateNotification);
notificationRouter.delete("/:id", deleteNotification);

module.exports = notificationRouter;
