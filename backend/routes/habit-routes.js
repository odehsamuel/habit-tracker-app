const express = require("express");
const habitController = require("../controller/habit-controller");

const habitRoute = express.Router();

habitRoute.get("/", habitController.getAllHabits);

habitRoute.post("/", habitController.createHabit);

// habitRoute.get("/:id", habitController.getSingleHabit);

// habitRoute.patch("/:id", habitController.updateHabit);

habitRoute.delete("/:id", habitController.deleteHabit);

module.exports = habitRoute;
