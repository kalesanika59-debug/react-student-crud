import React, { useState, useEffect } from "react";
import { addStudent, updateStudent } from "../services/StudentService";

const StudentForm = ({
  refresh,
  setRefresh,
  selectedStudent,
  setSelectedStudent,
}) => {

  const [form, setForm] = useState({
    id: "",
    name: "",
    age: "",
    mobile: "",
    location: "",
    qualification: "",
    passout: "",
    college: "",
  });

  useEffect(() => {
    if (selectedStudent) {
      setForm(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedStudent) {
      updateStudent(form)
        .then(() => {
          alert("Student Updated Successfully");

          setRefresh(refresh + 1);
          setSelectedStudent(null);

          setForm({
            id: "",
            name: "",
            age: "",
            mobile: "",
            location: "",
            qualification: "",
            passout: "",
            college: "",
          });
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      addStudent(form)
        .then(() => {
          alert("Student Added Successfully");

          setRefresh(refresh + 1);

          setForm({
            id: "",
            name: "",
            age: "",
            mobile: "",
            location: "",
            qualification: "",
            passout: "",
            college: "",
          });
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return (
    <>
      <h2>Student Form</h2>

      <form onSubmit={handleSubmit}>

        ID :
        <input
          type="number"
          name="id"
          value={form.id}
          onChange={handleChange}
        />
        <br /><br />

        Name :
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        Age :
        <input
          type="number"
          name="age"
          value={form.age}
          onChange={handleChange}
        />
        <br /><br />

        Mobile :
        <input
          type="text"
          name="mobile"
          value={form.mobile}
          onChange={handleChange}
        />
        <br /><br />

        Location :
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
        />
        <br /><br />

        Qualification :
        <input
          type="text"
          name="qualification"
          value={form.qualification}
          onChange={handleChange}
        />
        <br /><br />

        Passout Year :
        <input
          type="number"
          name="passout"
          value={form.passout}
          onChange={handleChange}
        />
        <br /><br />

        College :
        <input
          type="text"
          name="college"
          value={form.college}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">
          {selectedStudent ? "Update Student" : "Add Student"}
        </button>

      </form>
    </>
  );
};

export default StudentForm;