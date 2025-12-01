const ObjectId = require("mongodb").ObjectId;
const User = require("../model/user-model");
const generateToken = require("../utils/generateToken");

async function getAllUsers(req, res) {
  try {
    const users = await User.fetchAll();

    console.log(users);

    return users;
  } catch (err) {
    console.log(err);
  }
}

async function getSingleUser(req, res) {
  const id = new ObjectId(req.params.id);

  if (!id) {
    console.log("User not found!");
    return;
  }

  try {
    const user = await User.findOne(id);

    console.log(user);
  } catch (err) {
    console.log(err);
  }
}

function createUser(req, res) {
  if (!req.body.name || !req.body.email || !req.body.password) {
    console.log("Incomplete user details, try entering all the details.");
    return;
  }
  const user = new User(...[req.body]);

  try {
    user.save();
    console.log("User added successfully!");
  } catch (error) {
    console.log(error);
  }
}

async function loginUser(req, res) {
  const user = new User(...[req.body]);

  if (!req.body.email || !req.body.password) {
    console.log("Incomplete user details, try entering all the details.");
    return;
  }

  const existingUser = await user.compareUserEmail();

  if (!existingUser) {
    console.log("Email does not exist, try signing in first.");

    return;
  }
  const passwordCorrect = await user.compareUserPassword(existingUser.password);

  if (!passwordCorrect) {
    console.log("Password is Incorrect, try providing the right credentials.");
    return;
  }

  //actions to be carried out after logging user in successfully
  //Generate token
  const token = generateToken(existingUser);

  if (!token) {
    res.json({ message: "Failed to create token!" });
    return;
  }

  //
  res
    .cookie("access_token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    })
    .status(200)
    .json({
      message: "Login succesfful",
      user: existingUser,
    });
}

function logOutUser(req, res) {
  //handle logout for users
  res
    .cookie("access_token", "", {
      httpOnly: true,
      expires: new Date(0),
    })
    .status(200)
    .json({
      message: "Logged out successfully",
    });
}

async function updateUser(req, res) {
  const id = new ObjectId(req.params.id);

  const user = new User(...[req.body]);

  if (!id) {
    console.log("User not found!");
    return;
  }

  const currentUser = await User.findOne(id);
  try {
    await user.update(id, currentUser.password);
    console.log("User updated successfully!");
  } catch (err) {
    console.log(err);
  }
}

async function deleteUser(req, res) {
  const id = new ObjectId(req.params.id);

  try {
    await User.remove(id);
    console.log("User deleted successfully!");
  } catch (err) {
    console.log(err);
  }
}

module.exports = {
  getAllUsers,
  getSingleUser,
  createUser,
  loginUser,
  logOutUser,
  updateUser,
  deleteUser,
};
