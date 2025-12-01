const { MongoClient, ServerApiVersion } = require("mongodb");
// require("dotenv").config({ path: "./config.env" });

// console.log("Loaded URI:", process.env.MONGODB_URI); // debug

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(process.env.MONGODB_URI, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// const client = new MongoClient();

let database;
async function connectToDatabase() {
  const client = await MongoClient.connect("mongodb://localhost:27017");

  database = client.db("habitTrackerData");
  console.log("Connected to MongoDB database.");
}

function getDb() {
  if (!database) {
    console.log(
      "We encountered some issues connecting with the mongodb database."
    );
    return;
  }
  return database;
}

module.exports = {
  connectToDatabase: connectToDatabase,
  getDb: getDb,
};
