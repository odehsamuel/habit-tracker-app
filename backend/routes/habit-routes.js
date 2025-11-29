const express = require("express");
const habitController = require("../controller/habit-controller");
const verifyToken = require("../middleware/authProtectMiddleware");

const habitRoute = express.Router();

habitRoute.get("/", verifyToken, habitController.getAllHabits);

habitRoute.post("/", verifyToken, habitController.createHabit);

// habitRoute.get("/:id", habitController.getSingleHabit);

// habitRoute.patch("/:id", habitController.updateHabit);

habitRoute.delete("/:id", verifyToken, habitController.deleteHabit);

module.exports = habitRoute;
