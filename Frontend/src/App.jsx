import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");


  // FETCH STUDENTS

  const fetchStudents = () => {

    axios.get("http://localhost:5000/students")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };


  useEffect(() => {
    fetchStudents();
  }, []);



  // ADD STUDENT

  const addStudent = () => {

    if (name.trim() === "" || email.trim() === "") {
      alert("Please enter all fields");
      return;
    }

    axios.post("http://localhost:5000/students", {
      name,
      email
    })
      .then(() => {

        fetchStudents();

        setName("");
        setEmail("");

      })
      .catch((err) => {
        console.log(err);
      });
  };



  // DELETE STUDENT

  const deleteStudent = (id) => {

    axios.delete(`http://localhost:5000/students/${id}`)
      .then(() => {
        fetchStudents();
      })
      .catch((err) => {
        console.log(err);
      });
  };



  // SEARCH FILTER

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );



  return (

    <div style={{ padding: "20px" }}>

      <h1>Student Management System</h1>

      <br />



      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search Student Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />



      {/* ADD STUDENT */}

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={addStudent}>
        Add Student
      </button>

      <hr />



      {/* STUDENT LIST */}

      {
        filteredStudents.length === 0 ? (

          <h3>No Student Found</h3>

        ) : (

          filteredStudents.map((student) => (

            <div key={student.id}>

              <h3>{student.name}</h3>

              <p>{student.email}</p>

              <button
                onClick={() => deleteStudent(student.id)}
              >
                Delete
              </button>

              <hr />

            </div>

          ))
        )
      }

    </div>

  );
}

export default App;