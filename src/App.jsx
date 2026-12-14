
import { useState } from "react";
import StudentDetails from "./components/StudentDetails";
import "./App.css";

function App() {

  const [students, setStudents] = useState([
    {
      id: 101,
      name: "Rahul",
      course: "Java",
      marks: 85
    },
    {
      id: 102,
      name: "Priya",
      course: "Python",
      marks: 90
    },
    {
      id: 103,
      name: "Kiran",
      course: "React",
      marks: 78
    }
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [marks, setMarks] = useState("");
  const [search, setSearch] = useState("");

  // Add student
  function addStudent(e) {
    e.preventDefault();

    if (!name.trim() || !course.trim() || marks === "") {
      alert("Please fill all fields");
      return;
    }

    const markValue = Number(marks);

    if (markValue < 0 || markValue > 100) {
      alert("Marks must be between 0 and 100");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course.trim(),
      marks: markValue
    };

    setStudents((prevStudents) => [
      ...prevStudents,
      newStudent
    ]);

    setName("");
    setCourse("");
    setMarks("");
  }

  // Delete student
  function deleteStudent(id) {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  }

  // Search students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">

      <header>
        <h1>Student Management System</h1>
        <p>Manage your student records easily</p>
      </header>

      <div className="dashboard">

        <div className="stat-card">
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div className="stat-card">
          <h2>
            {students.length === 0
              ? 0
              : Math.round(
                  students.reduce(
                    (total, student) => total + student.marks,
                    0
                  ) / students.length
                )}%
          </h2>
          <p>Average Marks</p>
        </div>

      </div>

      <section className="form-section">

        <h2>Add New Student</h2>

        <form onSubmit={addStudent}>

          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          <input
            type="number"
            placeholder="Enter marks"
            min="0"
            max="100"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />

          <button type="submit">
            Add Student
          </button>

        </form>

      </section>

      <section className="list-section">

        <h2>Student Details</h2>

        <input
          type="text"
          className="search-input"
          placeholder="Search student by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredStudents.length > 0 ? (

          <div className="student-list">

            {filteredStudents.map((student) => (
              <StudentDetails
                key={student.id}
                student={student}
                onDelete={deleteStudent}
              />
            ))}

          </div>

        ) : (

          <p className="empty-message">
            No students found.
          </p>

        )}

      </section>

    </div>
  );
}

export default App;
