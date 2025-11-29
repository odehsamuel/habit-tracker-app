const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const db = require("./connect-database");
const habitRoute = require("./routes/habit-routes");
const userRoute = require("./routes/user-routes");
const protectRoute = require("./middleware/authProtectMiddleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use(protectRoute);
app.use("/users", userRoute);
app.use("/habits", habitRoute);
// app.use("/logs", habitLogRoute);

db.connectToDatabase()
  .then(() => {
    app.listen(3000);
    console.log("Server is running on port 3000");
  })
  .catch((error) => {
    console.log(`Failed to connect to the mongodb server: ${error}`);
  });
// test comment
