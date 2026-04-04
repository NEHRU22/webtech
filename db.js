const { MongoClient } = require("mongodb");

const mongoUrl = process.env.MONGO_URL;
const client = new MongoClient(mongoUrl);
const dbName = "vtopdb";

let dbObject = null;

async function connectDB() {
  if (dbObject) {
    return dbObject;
  }

  await client.connect();
  dbObject = client.db(dbName);
  return dbObject;
}

module.exports = connectDB;