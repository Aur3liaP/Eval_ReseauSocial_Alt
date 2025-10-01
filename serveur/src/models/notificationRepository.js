const AbstractRepository = require("./AbstractRepository.js");

class Notification extends AbstractRepository {
  constructor() {
    super({ table: "notifications" });
  }

  async findAll(filters = {}, limit = 10, offset = 0) {
    let sql = `SELECT id, type, title, content, priority, \`read\`, created_at FROM ${this.table}`;
    const conditions = [];
    const values = [];

    if (filters.read !== undefined) {
      conditions.push("`read` = ?");
      values.push(filters.read ? 1 : 0);
    }
    if (filters.type) {
      conditions.push("type = ?");
      values.push(filters.type);
    }
    if (filters.priority) {
      conditions.push("priority = ?");
      values.push(filters.priority);
    }

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    sql += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    values.push(parseInt(limit), parseInt(offset));

    const [rows] = await this.database.query(sql, values);
    return rows;
  }

  async count(filters = {}) {
    let sql = `SELECT COUNT(*) as count FROM ${this.table}`;
    const conditions = [];
    const values = [];

    if (filters.read !== undefined) {
      conditions.push("`read` = ?");
      values.push(filters.read ? 1 : 0);
    }
    if (filters.type) {
      conditions.push("type = ?");
      values.push(filters.type);
    }
    if (filters.priority) {
      conditions.push("priority = ?");
      values.push(filters.priority);
    }

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [rows] = await this.database.query(sql, values);
    return rows[0].count;
  }

  async countUnread() {
    const [rows] = await this.database.query(
      `SELECT COUNT(*) as unread FROM ${this.table} WHERE \`read\` = 0`
    );
    return rows[0].unread;
  }

  async findById(id) {
    const [rows] = await this.database.query(
      `SELECT id, type, title, content, priority, \`read\`, created_at FROM ${this.table} WHERE id = ?`,
      [id]
    );

    return rows[0];
  }

  async create(data) {
    const [result] = await this.database.query(
      `INSERT INTO ${this.table} (type, title, content, priority, recipient_id, sender_id, relation_id, expires_at, action_url, metadata)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.type,
        data.title,
        data.content,
        data.priority,
        data.recipient_id,
        data.sender_id,
        data.relation_id || null,
        data.expires_at || null,
        data.action_url || null,
        data.metadata || null,
      ]
    );

    return { result };
  }

  async markAsRead(id) {
    // Ici j'ajoute automatiquement la date pour read_at (updated_at se fait dans la bd)
    const now = new Date();
    await this.database.query(
      `UPDATE ${this.table} SET \`read\` = 1, read_at = ? WHERE id = ?`,
      [now, id]
    );
    return this.findById(id);
  }

  async delete(id) {
    const [rows] = await this.database.query(
      `DELETE FROM ${this.table} WHERE id = ?`,
      [id]
    );

    return rows;
  }
}

module.exports = new Notification();
