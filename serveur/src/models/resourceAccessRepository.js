const AbstractRepository = require("./AbstractRepository.js");

class ResourceAccess extends AbstractRepository {
  constructor() {
    super({ table: "ResourceAccess" });
  }

  async findByResourceAndUser(resourceId, userId) {
    const [rows] = await this.database.query(
      `SELECT * FROM ${this.table} WHERE resource_id = ? AND user_id = ?`,
      [resourceId, userId],
    );

    return rows[0];
  }

  async create(data) {
    const [result] = await this.database.query(
      `INSERT INTO ${this.table} (resource_id, user_id, access_type, expires_at, granted_by_id, granted_at)
    VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.resource_id,
        data.user_id,
        data.access_type,
        data.expires_at,
        data.granted_by_id,
        data.granted_at,
      ],
    );

    return { result };
  }
}

module.exports = new ResourceAccess();
