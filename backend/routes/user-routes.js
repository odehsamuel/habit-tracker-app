const express = require("express");
const userController = require("../controller/user-controller");

const userRoute = express.Router();

userRoute.get("/", userController.getAllUsers);

userRoute.post("/login", userController.loginUser);

userRoute.post("/sign-up", userController.createUser);

//protected routes
userRoute.get("/:id", userController.getSingleUser);

userRoute.patch("/:id", userController.updateUser);

userRoute.post("/logout", userController.logOutUser);

userRoute.delete("/:id", userController.deleteUser);

module.exports = userRoute;
