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

    async update(id, updates) {
      const fields = Object.keys(updates).map((key) => `${key} = ?`).join(", ");
      const values = Object.values(updates);

      await this.database.query(
        `UPDATE ${this.table} SET ${fields}, updated_at = NOW() WHERE id = ?`,
        [...values, id]
      );

      return this.findById(id);
    }

    async delete(id) {
      const [rows] = await this.database.query(`DELETE FROM ${this.table} WHERE id = ?`,
        [id]);
      return rows;
    }


  }

module.exports = new Event();