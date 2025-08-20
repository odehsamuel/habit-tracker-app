const express = require("express");
const cors = require("cors");
const db = require("./connect-server");

const app = express();

app.use(cors());
app.use(express.json());

db.connectToServer()
  .then(() => {
    app.listen(3000);
    console.log("Server is running on port 3000");
  })
  .catch((error) => {
    console.log(`Failed to connect to the mongodb server: ${error}`);
  });
