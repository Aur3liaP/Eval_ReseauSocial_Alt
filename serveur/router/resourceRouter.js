const express = require("express");
const {allResources, resourceDetails, addResource, updateResource, deleteResource, downloadResource,uptdateAccessResource } = require("../controllers/resourceController.js");
const resourceValidator = require("../validators/resourceValidator.js");
const resourceAccessValidator = require("../validators/resourceAccessValidator.js");
const resourceRouter = express.Router();

resourceRouter.get("/", allResources);
resourceRouter.get("/:id", resourceDetails);
resourceRouter.post("/", resourceValidator, addResource);
resourceRouter.put("/:id", resourceValidator, updateResource);
resourceRouter.delete("/:id", deleteResource);

resourceRouter.get("/:id/download", downloadResource);
resourceRouter.post("/:id/access", resourceAccessValidator, uptdateAccessResource);

module.exports = resourceRouter;