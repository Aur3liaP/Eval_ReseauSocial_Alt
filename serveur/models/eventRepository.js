const AbstractRepository = require("./AbstractRepository.js");

class Event extends AbstractRepository {
  constructor() {
    super({ table: "events" });
  }

  }

module.exports = new Event();