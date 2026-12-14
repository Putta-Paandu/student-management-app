
function StudentDetails({ student, onDelete }) {
  return (
    <div className="student-card">

      <div className="student-info">
        <h3>{student.name}</h3>

        <p>Student ID: {student.id}</p>
        <p>Course: {student.course}</p>
        <p>Marks: {student.marks}%</p>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default StudentDetails;
