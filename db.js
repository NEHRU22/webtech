const { MongoClient } = require("mongodb");

const mongoUrl = process.env.MONGO_URL; // from Render
const client = new MongoClient(mongoUrl);

let dbObject = null;

async function connectDB() {
  if (dbObject) {
    return dbObject;
  }

  await client.connect();
  dbObject = client.db("vtopdb");

  console.log("MongoDB Connected");

  return dbObject;
}

module.exports = connectDB;