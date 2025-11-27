const db = require("../connect-database");

class Habit {
  constructor(title, description, category, frequency) {
    this.userId = userId; // Register user Id, which is saved upon login on local storage or on session.
    this.title = title;
    this.description = description;
    this.category = category; // Academics|| Socials|| Sports|| Religious
    this.frequency = frequency; // Daily ||Weekly|| Monthly
  }

  static async fetchAll() {
    const habits = await db.getDb().collection("habits").find().toArray();

    return habits;
  }

  static async findOne() {
    const habit = await db
      .getDb()
      .collection("habits")
      .findOne({ _id: this.id });

    return habit;
  }

  async save() {
    const habit = {
      name: this.name,
      category: this.category,
      description: this.description,
      frequency: this.frequency,
      createdAt: new Date(),
    };

    await db.getDb().collection("habits").insertOne(habit);
  }

  static async remove(id) {
    await db.getDb().collection("habits").deleteOne({ _id: id });
  }
}

module.exports = Habit;
