const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// MYSQL CONNECTION

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Srtt@2004",
    database: "studentdb"
});

db.connect((err) => {
    if(err){
        console.log("Database Connection Failed");
    }
    else{
        console.log("Database Connected");
    }
});


// GET ALL STUDENTS

app.get("/students", (req, res) => {

    const sql = "SELECT * FROM students";

    db.query(sql, (err, result) => {
        if(err){
            res.send(err);
        }
        else{
            res.send(result);
        }
    });
});


// ADD STUDENT

app.post("/students", (req, res) => {

    const { name, email } = req.body;

    const sql = "INSERT INTO students(name,email) VALUES(?,?)";

    db.query(sql, [name, email], (err, result) => {
        if(err){
            res.send(err);
        }
        else{
            res.send("Student Added");
        }
    });
});


// DELETE STUDENT

app.delete("/students/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id=?";

    db.query(sql, [id], (err, result) => {
        if(err){
            res.send(err);
        }
        else{
            res.send("Student Deleted");
        }
    });
});



app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});