const AbstractRepository = require("./AbstractRepository.js");

class Notification extends AbstractRepository {
  constructor() {
    super({ table: "notifications" });
  }

  async findAll(filters = {}, limit = 10, offset = 0) {
    let sql = `SELECT * FROM ${this.table}`;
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
    const [rows] = await this.database.query(
      `SELECT COUNT(*) as count FROM ${this.table} WHERE \`read\` = 0`
    );
    return rows[0].count;
  }

  async findById(id) {
    const [rows] = await this.database.query(
      `SELECT * FROM ${this.table} WHERE id = ?`,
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
    await this.database.query(
      `UPDATE ${this.table} SET \`read\` = 1 WHERE id = ?`,
      [id]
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

module.exports = Notification;