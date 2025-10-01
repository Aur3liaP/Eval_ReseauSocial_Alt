const express = require("express");
const {allResources, resourceDetails, addResource, updateResource, deleteResource, downloadResource,accessResource } = require("../controllers/resourceController.js");
const resourceValidator = require("../validators/resourceValidator.js");
const resourceRouter = express.Router();

resourceRouter.get("/", allResources);
resourceRouter.get("/:id", resourceDetails);
resourceRouter.post("/", resourceValidator, addResource);
resourceRouter.put("/:id", resourceValidator, updateResource);
resourceRouter.delete("/:id", deleteResource);

resourceRouter.get("/:id/download", downloadResource);
resourceRouter.post("/:id/access", resourceValidator, accessResource);

module.exports = resourceRouter;