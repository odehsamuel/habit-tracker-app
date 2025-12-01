const bcrypt = require("bcrypt");
const db = require("../connect-database");

class User {
  constructor(user) {
    this.name = user.name;
    this.email = user.email;
    this.password = user.password;
    // this.subscriptionPlan = user.subscriptionPlan;
    // this.dailyReminders = {
    //   enabled,
    //   time,
    // };
    this.createdAt = new Date();
    // if (id) {
    //   this.id = id;
    // }
  }

  async compareUserEmail() {
    const user = await db
      .getDb()
      .collection("users")
      .findOne({ email: this.email });

    return user;
  }

  async compareUserPassword(hashedPassword) {
    return await bcrypt.compare(this.password, hashedPassword);
  }

  static async fetchAll() {
    const users = await db.getDb().collection("users").find({}).toArray();

    return users;
  }

  static async findOne(id) {
    const user = await db.getDb().collection("users").findOne({ _id: id });

    return user;
  }

  async save() {
    const hashedPassword = await bcrypt.hash(this.password, 12);
    const user = {
      name: this.name,
      email: this.email,
      password: hashedPassword,
      // subscriptionPlan: this.subscriptionPlan,
      createdAt: this.createdAt,
    };

    await db.getDb().collection("users").insertOne(user);
  }

  async update(id) {
    let hashedPassword;
    if (this.password) {
      hashedPassword = await bcrypt.hash(this.password, 12);
    } else if (!this.password) {
      hashedPassword = password;
    }

    const user = {
      $set: {
        name: this.name,
        email: this.email,
        password: hashedPassword,
        // subscriptionPlan: this.subscriptionPlan,
        createdAt: this.createdAt,
      },
    };
    await db.getDb().collection("users").updateOne({ _id: id }, user);
  }

  static async remove(id) {
    return await db.getDb().collection("users").deleteOne({ _id: id });
  }
}

module.exports = User;
