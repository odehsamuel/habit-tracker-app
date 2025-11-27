const mongodb = require("mongodb");
const Habit = require("../model/habit-model");

async function getAllHabits(req, res) {
  try {
    const habits = await Habit.fetchAll();

    console.log(habits);

    return habits;
  } catch (err) {
    console.log(err);
  }
}

function createHabit(req, res) {
  const habit = new Habit(
    req.body.name,
    req.body.description,
    req.body.category,
    req.body.frequency
  );

  try {
    habit.save();
    console.log("Habit has been successfully added.");
  } catch (error) {
    console.log(error);
  }
}

async function deleteHabit(req, res) {
  const id = new mongodb.ObjectId(req.params.id);

  try {
    await Habit.remove(id);
    console.log("Habit deleted successfully");
  } catch (error) {
    console.log(error);
  }
}

module.exports = {
  getAllHabits,
  createHabit,
  deleteHabit,
};
