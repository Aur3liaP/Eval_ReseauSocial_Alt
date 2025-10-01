const Resource = require("../models/resourceRepository.js");
const ResourceAccess = require("../models/resourceAccessRepository.js");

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
    const path = require('path');
    try {
        const { id } = req.params;
        const resource = await Resource.findById(id);

        if (!resource) {
            return res.status(404).json({ error: "Resource not found" });
        }

        const storageRoot = path.resolve(__dirname, '..', '..', 'serveur', 'storage');
        const relativePath = resource.path.startsWith('/')
        ? resource.path.slice(1)
        : resource.path;

        const fileName = resource.title.replace(/[^a-z0-9_\-\.]/gi, '_') + path.extname(resource.path);

        const filePath = path.resolve(storageRoot, relativePath);

        if (!filePath.startsWith(storageRoot)) {
        return res.status(400).json({ error: "Invalid file path" });
}

        if (!filePath.startsWith(storageRoot)) {
            return res.status(400).json({ error: "Invalid file path" });
        }

        res.download(filePath, fileName, (err) => {
            if (err) {
                console.error("Error during downloading resource:", err);
                if (err.code === 'ENOENT') {
                    return res.status(404).json({ error: "File not found on server" });
                }
                res.status(500).json({ error: "Server error during download" });
            }
        });

   } catch (error) {
        console.error("Error downloading resource :", error);
        res.status(500).json({ error: "Server error"});
   }
}

const accessResource = async (req, res) => {
    try {
        const { id: resource_id } = req.params;
        const { user_id, access_type, expires_at, granted_by_id } = req.body;

        const data = { resource_id, user_id, access_type, expires_at, granted_by_id, granted_at: new Date()};
        const updatedAccessResource = await ResourceAccess.create(data);
        res.status(200).json(updatedAccessResource);
   } catch (error) {
        console.error("Error updating resource access :", error);
        res.status(500).json({ error: "Server error"});
   }
}


module.exports = {
    allResources, resourceDetails, addResource, updateResource, deleteResource, downloadResource,accessResource
}