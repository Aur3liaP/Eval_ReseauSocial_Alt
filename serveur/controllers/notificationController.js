const Notification = require("../models/notificationRepository.js");

const allNotification = async (req, res) => {
    try {
        const { read, type, priority, page = 1, limit = 10 } = req.query

        const filters = {};
        if (read !== undefined) {
            filters.read = read === 'true';
        }
        if (type) {
            filters.type = type;
        }
        if (priority) {
            filters.priority = priority;
        }
        
        const offset = (page - 1) * limit;
        
        const total = await Notification.count(filters);
        const unread = await Notification.countUnread();
        const filteredNotifications = await Notification.findAll(filters, parseInt(limit), offset);
        
        res.status(200).json({
        total,
        unread,
        page: parseInt(page),
        limit: parseInt(limit),
        data: filteredNotifications
        });
    } catch (error) {
        console.error("Error fetching notifications details:", error);
        res.status(500).json({ error: "Server error"});
    }
}

const notificationDetails = async (req, res) => {
    try {
    const {id} = req.params;
    const notification = await Notification.findById(id);
    
    if (!notification) {
      return res.status(404).json({ error: "Notification not found"});
    }
    
    res.status(200).json(notification);

    } catch (error) {
        console.error("Error fetching notification details:", error);
        res.status(500).json({ error: "Server error"});
    }
}

const addNotification = async (req, res) => {
    try {
        const {type, title, content, priority, recipient_id, sender_id, relation_id, action_url, metadata } = req.body;
        const metadatas = metadata ? JSON.stringify(metadata) : null
        
        // Ici je fais en sorte que la date d'expiration se mette automatiquement pour ne pas alourdir la requête du front
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 90);

        const datas = {type, title, content, priority, recipient_id, sender_id, relation_id, action_url,
            expires_at : expiresAt,
            metadata : metadatas }
        
        const newNotification = await Notification.create(datas)
        res.status(201).json(newNotification);
        
    } catch (error) {
        console.error("Error creating notification :", error);
        res.status(500).json({ error: "Server error"});
    }
}

const updateNotification = async (req, res) => {
    try {
    const {id} = req.params;
    const notification = await Notification.findById(id);
    
    if (!notification) {
      return res.status(404).json({ error: "Notification not found"});
    }

    const updatedNotification = await Notification.markAsRead(id);
    res.status(200).json(updatedNotification);

    } catch (error) {
        console.error("Error updating notification :", error);
        res.status(500).json({ error: "Server error"});
    }
}

const deleteNotification = async (req, res) => {
    try {
    const {id} = req.params;
    const notification = await Notification.findById(id);
    
    if (!notification) {
      return res.status(404).json({ error: "Notification not found"});
    }
    
    await Notification.delete(id);
    res.status(200).send();
    } catch (error) {
        console.error("Error deleting notification :", error);
        res.status(500).json({ error: "Server error"});
    }
}


module.exports = {allNotification, notificationDetails, addNotification, updateNotification, deleteNotification}