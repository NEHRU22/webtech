const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");
const connectDB = require("./db");

const PORT = process.env.PORT || 3000;

const dashboardData = {
  Sunny: {
    attendance: {
      title: "Attendance Details",
      items: [
        { subject: "Mathematics", faculty: "Dr. Rao", attendance: "85%" },
        { subject: "DBMS", faculty: "Ms. Kavya", attendance: "90%" },
        { subject: "Operating Systems", faculty: "Mr. Ramesh", attendance: "78%" }
      ]
    },
    marks: {
      title: "Marks View",
      items: [
        { subject: "Mathematics", cat1: 18, cat2: 19, fat: 72 },
        { subject: "DBMS", cat1: 20, cat2: 17, fat: 75 },
        { subject: "Operating Systems", cat1: 16, cat2: 18, fat: 70 }
      ]
    },
    timetable: {
      title: "Time Table",
      items: [
        { day: "Monday", period1: "Maths", period2: "DBMS", period3: "OS" },
        { day: "Tuesday", period1: "OS", period2: "Maths", period3: "DBMS" },
        { day: "Wednesday", period1: "DBMS", period2: "OS", period3: "Maths" }
      ]
    },
    profile: {
      title: "Student Profile",
      items: [
        { field: "Name", value: "Sunny" },
        { field: "Reg No", value: "22BCE1001" },
        { field: "Programme", value: "B.Tech CSE" },
        { field: "School", value: "SCOPE" }
      ]
    },
    fees: {
      title: "Fee Details",
      items: [
        { type: "Tuition Fee", status: "Paid", amount: "50000" },
        { type: "Hostel Fee", status: "Paid", amount: "30000" },
        { type: "Exam Fee", status: "Pending", amount: "2000" }
      ]
    },
    assignments: {
      title: "Assignments",
      items: [
        { subject: "Mathematics", title: "Unit 3 Problems", status: "Submitted" },
        { subject: "DBMS", title: "Normalization Exercise", status: "Pending" },
        { subject: "Operating Systems", title: "Process Scheduling", status: "Submitted" }
      ]
    },
    results: {
      title: "Exam Results",
      items: [
        { subject: "Mathematics", grade: "A" },
        { subject: "DBMS", grade: "A+" },
        { subject: "Operating Systems", grade: "B+" }
      ]
    }
  },

  Rahul: {
    attendance: {
      title: "Attendance Details",
      items: [
        { subject: "Mathematics", faculty: "Dr. Rao", attendance: "75%" },
        { subject: "DBMS", faculty: "Ms. Kavya", attendance: "80%" },
        { subject: "Operating Systems", faculty: "Mr. Ramesh", attendance: "70%" }
      ]
    },
    marks: {
      title: "Marks View",
      items: [
        { subject: "Mathematics", cat1: 15, cat2: 16, fat: 65 },
        { subject: "DBMS", cat1: 17, cat2: 15, fat: 68 },
        { subject: "Operating Systems", cat1: 14, cat2: 16, fat: 60 }
      ]
    },
    timetable: {
      title: "Time Table",
      items: [
        { day: "Monday", period1: "OS", period2: "Maths", period3: "DBMS" },
        { day: "Tuesday", period1: "DBMS", period2: "OS", period3: "Maths" },
        { day: "Wednesday", period1: "Maths", period2: "DBMS", period3: "OS" }
      ]
    },
    profile: {
      title: "Student Profile",
      items: [
        { field: "Name", value: "Rahul" },
        { field: "Reg No", value: "22BCE1002" },
        { field: "Programme", value: "B.Tech CSE" },
        { field: "School", value: "SCOPE" }
      ]
    },
    fees: {
      title: "Fee Details",
      items: [
        { type: "Tuition Fee", status: "Paid", amount: "50000" },
        { type: "Hostel Fee", status: "Pending", amount: "30000" },
        { type: "Exam Fee", status: "Paid", amount: "2000" }
      ]
    },
    assignments: {
      title: "Assignments",
      items: [
        { subject: "Mathematics", title: "Matrices Assignment", status: "Submitted" },
        { subject: "DBMS", title: "ER Diagram", status: "Submitted" },
        { subject: "Operating Systems", title: "Deadlock Report", status: "Pending" }
      ]
    },
    results: {
      title: "Exam Results",
      items: [
        { subject: "Mathematics", grade: "B+" },
        { subject: "DBMS", grade: "A" },
        { subject: "Operating Systems", grade: "B" }
      ]
    }
  },

  Priya: {
    attendance: {
      title: "Attendance Details",
      items: [
        { subject: "Mathematics", faculty: "Dr. Rao", attendance: "92%" },
        { subject: "DBMS", faculty: "Ms. Kavya", attendance: "88%" },
        { subject: "Operating Systems", faculty: "Mr. Ramesh", attendance: "91%" }
      ]
    },
    marks: {
      title: "Marks View",
      items: [
        { subject: "Mathematics", cat1: 20, cat2: 19, fat: 80 },
        { subject: "DBMS", cat1: 19, cat2: 20, fat: 78 },
        { subject: "Operating Systems", cat1: 18, cat2: 19, fat: 76 }
      ]
    },
    timetable: {
      title: "Time Table",
      items: [
        { day: "Monday", period1: "DBMS", period2: "Maths", period3: "OS" },
        { day: "Tuesday", period1: "Maths", period2: "OS", period3: "DBMS" },
        { day: "Wednesday", period1: "OS", period2: "DBMS", period3: "Maths" }
      ]
    },
    profile: {
      title: "Student Profile",
      items: [
        { field: "Name", value: "Priya" },
        { field: "Reg No", value: "22BCE1003" },
        { field: "Programme", value: "B.Tech CSE" },
        { field: "School", value: "SCOPE" }
      ]
    },
    fees: {
      title: "Fee Details",
      items: [
        { type: "Tuition Fee", status: "Paid", amount: "50000" },
        { type: "Hostel Fee", status: "Paid", amount: "30000" },
        { type: "Exam Fee", status: "Paid", amount: "2000" }
      ]
    },
    assignments: {
      title: "Assignments",
      items: [
        { subject: "Mathematics", title: "Calculus Worksheet", status: "Submitted" },
        { subject: "DBMS", title: "SQL Queries", status: "Submitted" },
        { subject: "Operating Systems", title: "CPU Scheduling", status: "Submitted" }
      ]
    },
    results: {
      title: "Exam Results",
      items: [
        { subject: "Mathematics", grade: "A+" },
        { subject: "DBMS", grade: "A+" },
        { subject: "Operating Systems", grade: "A" }
      ]
    }
  },

  Ankit: {
    attendance: {
      title: "Attendance Details",
      items: [
        { subject: "Mathematics", faculty: "Dr. Rao", attendance: "65%" },
        { subject: "DBMS", faculty: "Ms. Kavya", attendance: "70%" },
        { subject: "Operating Systems", faculty: "Mr. Ramesh", attendance: "60%" }
      ]
    },
    marks: {
      title: "Marks View",
      items: [
        { subject: "Mathematics", cat1: 12, cat2: 14, fat: 55 },
        { subject: "DBMS", cat1: 13, cat2: 15, fat: 58 },
        { subject: "Operating Systems", cat1: 11, cat2: 13, fat: 52 }
      ]
    },
    timetable: {
      title: "Time Table",
      items: [
        { day: "Monday", period1: "Maths", period2: "OS", period3: "DBMS" },
        { day: "Tuesday", period1: "DBMS", period2: "Maths", period3: "OS" },
        { day: "Wednesday", period1: "OS", period2: "DBMS", period3: "Maths" }
      ]
    },
    profile: {
      title: "Student Profile",
      items: [
        { field: "Name", value: "Ankit" },
        { field: "Reg No", value: "22BCE1004" },
        { field: "Programme", value: "B.Tech CSE" },
        { field: "School", value: "SCOPE" }
      ]
    },
    fees: {
      title: "Fee Details",
      items: [
        { type: "Tuition Fee", status: "Pending", amount: "50000" },
        { type: "Hostel Fee", status: "Paid", amount: "30000" },
        { type: "Exam Fee", status: "Pending", amount: "2000" }
      ]
    },
    assignments: {
      title: "Assignments",
      items: [
        { subject: "Mathematics", title: "Probability Problems", status: "Pending" },
        { subject: "DBMS", title: "Transactions Assignment", status: "Submitted" },
        { subject: "Operating Systems", title: "Memory Management", status: "Pending" }
      ]
    },
    results: {
      title: "Exam Results",
      items: [
        { subject: "Mathematics", grade: "B" },
        { subject: "DBMS", grade: "B+" },
        { subject: "Operating Systems", grade: "B" }
      ]
    }
  },

  Neha: {
    attendance: {
      title: "Attendance Details",
      items: [
        { subject: "Mathematics", faculty: "Dr. Rao", attendance: "88%" },
        { subject: "DBMS", faculty: "Ms. Kavya", attendance: "84%" },
        { subject: "Operating Systems", faculty: "Mr. Ramesh", attendance: "86%" }
      ]
    },
    marks: {
      title: "Marks View",
      items: [
        { subject: "Mathematics", cat1: 17, cat2: 18, fat: 72 },
        { subject: "DBMS", cat1: 18, cat2: 17, fat: 70 },
        { subject: "Operating Systems", cat1: 16, cat2: 17, fat: 68 }
      ]
    },
    timetable: {
      title: "Time Table",
      items: [
        { day: "Monday", period1: "DBMS", period2: "Maths", period3: "OS" },
        { day: "Tuesday", period1: "OS", period2: "DBMS", period3: "Maths" },
        { day: "Wednesday", period1: "Maths", period2: "OS", period3: "DBMS" }
      ]
    },
    profile: {
      title: "Student Profile",
      items: [
        { field: "Name", value: "Neha" },
        { field: "Reg No", value: "22BCE1005" },
        { field: "Programme", value: "B.Tech CSE" },
        { field: "School", value: "SCOPE" }
      ]
    },
    fees: {
      title: "Fee Details",
      items: [
        { type: "Tuition Fee", status: "Paid", amount: "50000" },
        { type: "Hostel Fee", status: "Paid", amount: "30000" },
        { type: "Exam Fee", status: "Paid", amount: "2000" }
      ]
    },
    assignments: {
      title: "Assignments",
      items: [
        { subject: "Mathematics", title: "Integration Sheet", status: "Submitted" },
        { subject: "DBMS", title: "Joins Practice", status: "Pending" },
        { subject: "Operating Systems", title: "Threads Assignment", status: "Submitted" }
      ]
    },
    results: {
      title: "Exam Results",
      items: [
        { subject: "Mathematics", grade: "A" },
        { subject: "DBMS", grade: "A" },
        { subject: "Operating Systems", grade: "B+" }
      ]
    }
  }
};

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, function (error, content) {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("File not found");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
}

const server = http.createServer(async function (req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  if (req.method === "GET" && pathname === "/") {
    serveFile(res, path.join(__dirname, "public", "index.html"), "text/html");
    return;
  }

  if (req.method === "GET" && pathname === "/login.html") {
    serveFile(res, path.join(__dirname, "public", "login.html"), "text/html");
    return;
  }

  if (req.method === "GET" && pathname === "/dashboard.html") {
    serveFile(res, path.join(__dirname, "public", "dashboard.html"), "text/html");
    return;
  }

  if (req.method === "GET" && pathname === "/style.css") {
    serveFile(res, path.join(__dirname, "public", "style.css"), "text/css");
    return;
  }

  if (req.method === "GET" && pathname === "/script.js") {
    serveFile(res, path.join(__dirname, "public", "script.js"), "application/javascript");
    return;
  }

  if (req.method === "POST" && pathname === "/login") {
    let body = "";

    req.on("data", function (chunk) {
      body += chunk.toString();
    });

    req.on("end", async function () {
      try {
        const data = JSON.parse(body);
        const username = data.username;
        const password = data.password;
        const role = data.role;

        if (!username || !password || !role) {
          sendJson(res, 400, {
            success: false,
            message: "Please fill all fields"
          });
          return;
        }

        const db = await connectDB();
        const usersCollection = db.collection("users");

        const user = await usersCollection.findOne({
          username: username,
          password: password,
          role: role
        });

        if (user) {
          sendJson(res, 200, {
            success: true,
            message: "Login successful",
            user: {
              username: user.username,
              name: user.name,
              role: user.role
            }
          });
        } else {
          sendJson(res, 401, {
            success: false,
            message: "Invalid username or password"
          });
        }
      } catch (error) {
        sendJson(res, 500, {
          success: false,
          message: "Server error",
          error: error.message
        });
      }
    });
    return;
  }

  if (req.method === "GET" && pathname === "/dashboard") {
    const username = parsedUrl.query.username;

    if (!username) {
      sendJson(res, 400, {
        success: false,
        message: "Username is required"
      });
      return;
    }

    if (dashboardData[username]) {
      sendJson(res, 200, {
        success: true,
        data: dashboardData[username]
      });
    } else {
      sendJson(res, 404, {
        success: false,
        message: "No dashboard data found"
      });
    }
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Route not found");
});

server.listen(PORT, function () {
  console.log("Server running on port " + PORT);
});