// require("dotenv").config({ path: "./config.env" });
const jwt = require("jsonwebtoken");
const User = require("../model/user-model");

async function protectRoute(req, res, next) {
  console.log(process.env.SECRET_KEY);
  const token = req.cookie.access_token;

  if (!token) {
    return res.status(401).json({
      message: "User is unauthorized for this page, try logging in again!",
    });
  }

  try {
    const decoded = jwt.decode(token, process.env.SECRET_KEY);

    req.user = await User.findOne(decoded.email);
    next();
    return token;
  } catch (error) {
    res.status(401).json({
      message: "Token has expired or failed, try logging in again!",
    });
  }
}

module.exports = protectRoute;
