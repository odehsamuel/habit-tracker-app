const { MongoClient, ServerApiVersion } = require("mongodb");
require("dotenv").config({ path: "./config.env" });

// console.log("Loaded URI:", process.env.MONGODB_URI); // debug

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(process.env.MONGODB_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let database;
async function connectToServer() {
  await client.connect();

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
  connectToServer: connectToServer,
  getDb: getDb,
};

// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log(
//       "Pinged your deployment. You successfully connected to MongoDB!"
//     );
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);
