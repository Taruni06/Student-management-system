import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");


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



  return (
    <div style={{padding:"20px"}}>

      <h1>Student Management System</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={addStudent}>
        Add Student
      </button>


      <hr />

      {
        students.map((student) => (
          <div key={student.id}>

            <h3>{student.name}</h3>

            <p>{student.email}</p>

            <button onClick={() => deleteStudent(student.id)}>
              Delete
            </button>

            <hr />

          </div>
        ))
      }

    </div>
  );
}

export default App;