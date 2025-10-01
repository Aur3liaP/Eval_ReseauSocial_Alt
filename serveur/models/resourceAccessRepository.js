const AbstractRepository = require("./AbstractRepository.js");

class ResourceAccess extends AbstractRepository {
  constructor() {
    super({ table: "ResourceAccess" });
  }

async findByResourceAndUser(id, user_id) {
    const [rows] = await this.database.query(
      `SELECT * FROM ${this.table} WHERE id = ? AND user_id = ?`,
      [id, user_id]
    );

    return rows[0];
}

async create (data) {
    const [result] = await this.database.query(
      `INSERT INTO ${this.table} (resource_id, user_id, access_type, expires_at, granted_by_id )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.id, data.user_id, data.access_type, data.expires_at, data.user_id ]
    );

    return { result };
}

}

module.exports = new ResourceAccess();