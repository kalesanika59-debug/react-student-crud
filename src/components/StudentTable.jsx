import React from "react";
import axios from "axios";

const StudentTable = ({
  students,
  refresh,
  setRefresh,
  setSelectedStudent,
}) => {

  const handleDelete = (id) => {
    axios
      .delete("http://localhost:3000/students/" + id)
      .then(() => {
        alert("Student Deleted");
        setRefresh(refresh + 1);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <table border="2" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>NAME</th>
          <th>AGE</th>
          <th>MOBILE</th>
          <th>LOCATION</th>
          <th>QUALIFICATION</th>
          <th>PASSOUT</th>
          <th>COLLEGE</th>
          <th>ACTION</th>
        </tr>
      </thead>

      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.mobile}</td>
            <td>{s.location}</td>
            <td>{s.qualification}</td>
            <td>{s.passout}</td>
            <td>{s.college}</td>

            <td>
              <button onClick={() => setSelectedStudent(s)}>
                Edit
              </button>

              &nbsp;

              <button onClick={() => handleDelete(s.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StudentTable;