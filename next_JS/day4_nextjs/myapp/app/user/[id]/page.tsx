
import { notFound } from "next/navigation";
import Link from "next/link";
import students from "../../data/student_data.json";

export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function UserProfile({
  params,
}: Props) {
  const { id } = await params;

  const student = students.find(
    (item) => item.id === id
  );

  if (!student) {
    notFound();
  }

  return (
    <div className="profile-container">
      <Link href="/user" className="back-link">
        ← Back to Students
      </Link>

      <div className="profile-card">
        <div className="profile-avatar">
          {student.name.charAt(0)}
        </div>

        <h1>{student.name}</h1>
        <p className="profile-subtitle">
          Student Profile
        </p>

        <div className="student-details">
          <div>
            <label>Student ID</label>
            <p>{student.id}</p>
          </div>

          <div>
            <label>Full Name</label>
            <p>{student.name}</p>
          </div>

          <div>
            <label>Age</label>
            <p>{student.age} Years</p>
          </div>

          <div>
            <label>Course</label>
            <p>{student.course}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{student.email}</p>
          </div>

          <div>
            <label>City</label>
            <p>{student.city}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
