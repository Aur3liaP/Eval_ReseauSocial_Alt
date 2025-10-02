const AbstractRepository = require("./AbstractRepository.js");

class Event extends AbstractRepository {
  constructor() {
    super({ table: "eventrsvps" });
  }

  async create(eventId, data) {
    const [result] = await this.database.query(
      `INSERT INTO ${this.table} (status, response_date, notes, event_id, user_id)
        VALUES (?, NOW(), ?, ?, ?)`,
      [data.status, data.notes || null, eventId, data.user_id]
    );

    return this.findById(result.insertId);
  }

  async findById(id) {
    const [rows] = await this.database.query(
      `SELECT * FROM ${this.table} WHERE id = ?`,
      [id]
    );
    return rows[0];
  }

  async findByEventAndUser(eventId, userId) {
    const [rows] = await this.database.query(
      `SELECT
      ${this.table}.*,
      CONCAT(users.firstname, ' ', users.lastname) AS user_name,
      users.email AS user_email
    FROM
      ${this.table}
    JOIN
      users ON ${this.table}.user_id = users.id
    WHERE
      ${this.table}.event_id = ? AND ${this.table}.user_id = ?`,
      [eventId, userId]
    );
    return rows[0];
  }

  async update(id, eventId, updates) {
    const fields = Object.keys(updates)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(updates);

    await this.database.query(
      `UPDATE ${this.table} SET ${fields}, event_id = ?, updated_at = NOW() WHERE id = ?`,
      [...values, eventId, id]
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

module.exports = new Event();
