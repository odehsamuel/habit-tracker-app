const express = require("express");
const userController = require("../controller/user-controller");

const userRoute = express.Router();

userRoute.get("/", userController.getAllUsers);

userRoute.get("/:id", userController.getSingleUser);

userRoute.post("/sign-up", userController.createUser);

userRoute.post("/login", userController.loginUser);

userRoute.post("/logout", userController.logOutUser);

userRoute.patch("/:id", userController.updateUser);

userRoute.delete("/:id", userController.deleteUser);

module.exports = userRoute;
