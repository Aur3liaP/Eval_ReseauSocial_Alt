const express = require("express");
const apiRouter = express.Router();

const notificationRouter = require("./notificationRouter.js");
const eventRouter = require("./eventRouter.js");
// const resourceRouter = require("./resourceRouter");

apiRouter.use("/notifications", notificationRouter);
apiRouter.use("/events", eventRouter);
// apiRouter.use("/resources", resourcesRouter);

module.exports = apiRouter;