import React, { useEffect, useState } from "react";
import { getStudents } from "./services/StudentService";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";
import "./App.css";

const App = () => {
  const [students, setStudents] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchId, setSearchId] = useState("");

  const loadStudents = () => {
    getStudents()
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    loadStudents();
  }, [refresh]);

  // Search by ID
  const filteredStudents = searchId
    ? students.filter((student) => student.id == searchId)
    : students;

  return (
    <center>
      <h1>Student Management System</h1>

      <h3>Search Student By ID</h3>

      <input
        type="number"
        placeholder="Enter Student ID"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />

      <br /><br />

      <StudentTable
        students={filteredStudents}
        refresh={refresh}
        setRefresh={setRefresh}
        setSelectedStudent={setSelectedStudent}
      />

      <br />

      <StudentForm
        refresh={refresh}
        setRefresh={setRefresh}
        selectedStudent={selectedStudent}
        setSelectedStudent={setSelectedStudent}
      />
    </center>
  );
};

export default App;