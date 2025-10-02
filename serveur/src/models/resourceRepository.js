const AbstractRepository = require("./AbstractRepository.js");

class Resource extends AbstractRepository {
  constructor() {
    super({ table: "SharedResources" });
  }

  async findAll() {
    const [rows] = await this.database.query(`SELECT * FROM ${this.table}`);
    return rows;
  }

  async create(data) {
    const [result] = await this.database.query(
      `INSERT INTO ${this.table} (title, description, resource_type, path, mime_type, size, is_public, creator_id, parent_id, metadata)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.description || null,
        data.resource_type,
        data.path,
        data.mime_type,
        data.size,
        data.is_public,
        data.creator_id,
        data.parent_id || null,
        data.metadata ? JSON.stringify(data.metadata) : null,
      ]
    );

    return this.findById(result.insertId);
  }

  async findById(id) {
    const [rows] = await this.database.query(
      `SELECT
      ${this.table}.*,
      CONCAT(users.firstname, ' ', users.lastname) AS user_name
       FROM ${this.table}
      JOIN
      users ON ${this.table}.creator_id = users.id
       WHERE ${this.table}.id = ?`,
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

module.exports = new Resource();
