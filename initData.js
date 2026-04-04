const connectDB = require("./db");

async function insertSampleData() {
  try {
    const db = await connectDB();
    const usersCollection = db.collection("users");

    const users = [
      {
        username: "Sunny",
        password: "12345",
        role: "student",
        name: "Student One"
      },
      {
        username: "Rahul",
        password: "11111",
        role: "student",
        name: "Student Two"
      },
      {
        username: "Priya",
        password: "22222",
        role: "student",
        name: "Student Three"
      },
      {
        username: "Ankit",
        password: "33333",
        role: "student",
        name: "Student Four"
      },
      {
        username: "Neha",
        password: "44444",
        role: "student",
        name: "Student Five"
      }
    ];

    for (let i = 0; i < users.length; i++) {
      const oldUser = await usersCollection.findOne({
        username: users[i].username
      });

      if (!oldUser) {
        await usersCollection.insertOne(users[i]);
        console.log(users[i].username + " inserted");
      } else {
        console.log(users[i].username + " already exists");
      }
    }

    process.exit();
  } catch (error) {
    console.log("Error:", error.message);
    process.exit();
  }
}

insertSampleData();