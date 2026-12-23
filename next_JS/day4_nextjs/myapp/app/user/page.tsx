
import Link from "next/link";
import students from "../data/student_data.json";

export default function Users() {
  return (
    <div className="container">

      <h1>Student Directory</h1>
      <p className="subtitle">
        Click on any student to view complete information.
      </p>

      <div className="student-grid">

        {students.map((student) => (
          <Link
            href={`/user/${student.id}`}
            key={student.id}
            className="student-card"
          >

            <div className="avatar">
              {student.name.charAt(0)}
            </div>

            <h2>{student.name}</h2>

            <p>{student.course}</p>

            <p>Age: {student.age}</p>

            <p>City: {student.city}</p>

            <span className="view-btn">
              View Student Details →
            </span>

          </Link>
        ))}

      </div>
    </div>
  );
}
