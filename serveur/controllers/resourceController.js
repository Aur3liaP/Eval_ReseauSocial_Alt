const Resource = require("../models/resourceRepository.js");

const allResources = async (req, res) => {
    try {
    const resource = await Resource.findAll();
    
    res.status(200).json(resource);

    } catch (error) {
        console.error("Error fetching resource :", error);
        res.status(500).json({ error: "Server error"});
    }
}

const resourceDetails = async (req, res) => {
    try {
    const {id} = req.params;
    const resource = await Resource.findById(id);
    
    if (!resource) {
      return res.status(404).json({ error: "resource not found"});
    }
    
    res.status(200).json(resource);

    } catch (error) {
        console.error("Error fetching resource details:", error);
        res.status(500).json({ error: "Server error"});
    }
}

const addResource = async (req, res) => {
  try {
    const resource = await Resource.create(req.body);

    res.status(201).json(resource);

  } catch (error) {
    console.error("Error creating resource:", error);
    res.status(500).json({ error: "Server error" });
  }
}

const updateResource = async (req, res) => {
    try {
        const {id} = req.params;
        const resource = await Resource.findById(id);
        
        if (!resource) {
          return res.status(404).json({ error: "resource not found"});
        }
    
        const updatedresource = await Resource.update(id, req.body);
        res.status(200).json(updatedresource);
    
    } catch (error) {
        console.error("Error updating resource :", error);
        res.status(500).json({ error: "Server error"});
    }
}

const deleteResource = async (req, res) => {
    try {
        const {id} = req.params;
        const resource = await Resource.findById(id);
        
        if (!resource) {
          return res.status(404).json({ error: "resource not found"});
        }
        
        await Resource.delete(id);
        res.status(200).send();
   } catch (error) {
        console.error("Error deleting resource :", error);
        res.status(500).json({ error: "Server error"});
   }
}


const downloadResource = async (req, res) => {
    try {

   } catch (error) {
        console.error("Error download resource :", error);
        res.status(500).json({ error: "Server error"});
   }
}

const uptdateAccessResource = async (req, res) => {
    try {

   } catch (error) {
        console.error("Error download resource :", error);
        res.status(500).json({ error: "Server error"});
   }
}


module.exports = {
    allResources, resourceDetails, addResource, updateResource, deleteResource, downloadResource,uptdateAccessResource
}