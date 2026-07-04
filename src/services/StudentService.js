import axios from "axios";

const API_URL = "http://localhost:3000/students";

// Get all students
export const getStudents = () => {
  return axios.get(API_URL);
};

// Add new student
export const addStudent = (student) => {
  return axios.post(API_URL, student);
};

// Update student
export const updateStudent = (student) => {
  return axios.put(API_URL + "/" + student.id, student);
};

// Delete student
export const deleteStudent = (id) => {
  return axios.delete(API_URL + "/" + id);
};