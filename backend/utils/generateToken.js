require("dotenv").config({ path: "./config.env" });
const jwt = require("jsonwebtoken");

function generateToken(payload) {
  return jwt.sign(payload, process.env.SECRET_KEY, {
    expiresIn: "1h",
  });
}

module.exports = generateToken;
