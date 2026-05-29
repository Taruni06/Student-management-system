const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DATABASE CONNECTION

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Srtt@2004",
  database: "studentdb",
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed");
    console.log(err);
    return;
  }

  console.log("Database Connected");
});

// TEST ROUTE

app.get("/", (req, res) => {
  res.send("Backend Working");
});

// GET ALL STUDENTS

app.get("/students", (req, res) => {
  console.log("GET /students called");

  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// ADD STUDENT

app.post("/students", (req, res) => {
  const { name, email } = req.body;

  const sql = "INSERT INTO students(name,email) VALUES(?,?)";

  db.query(sql, [name, email], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({
      message: "Student Added Successfully",
    });
  });
});

// UPDATE STUDENT

app.put("/students/:id", (req, res) => {
  const id = req.params.id;
  const { name, email } = req.body;

  const sql =
    "UPDATE students SET name = ?, email = ? WHERE id = ?";

  db.query(sql, [name, email, id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({
      message: "Student Updated Successfully",
    });
  });
});

// DELETE STUDENT

app.delete("/students/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM students WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({
      message: "Student Deleted Successfully",
    });
  });
});

// START SERVER

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});