const AbstractRepository = require("./AbstractRepository.js");

class Event extends AbstractRepository {
  constructor() {
    super({ table: "events" });
  }

  async findAll() {
    const [rows] = await this.database.query(
      `SELECT 
      ${this.table}.*,
    GROUP_CONCAT(DISTINCT SharedResources.title SEPARATOR '||') AS resource_names
    FROM ${this.table}
    LEFT JOIN EventResources ON ${this.table}.id = EventResources.event_id
    LEFT JOIN SharedResources ON EventResources.resource_id = SharedResources.id
    GROUP BY ${this.table}.id`
    );

    return rows.map((row) => {
    const { resource_names, ...eventData } = row;
    
    return {
      ...eventData,
      resources: resource_names ? resource_names.split("||") : []
    };
  });
  }

  async create(data) {
    const [result] = await this.database.query(
      `INSERT INTO ${this.table} 
      (title, description, start_date, end_date, location, location_type, 
       max_participants, is_private, status, creator_id, group_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.description || null,
        data.start_date,
        data.end_date,
        data.location || null,
        data.location_type,
        data.max_participants || null,
        data.is_private,
        data.status,
        data.creator_id,
        data.group_id || null,
      ]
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
    const fields = Object.keys(updates)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(updates);

    await this.database.query(
      `UPDATE ${this.table} SET ${fields}, updated_at = NOW() WHERE id = ?`,
      [...values, id]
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
