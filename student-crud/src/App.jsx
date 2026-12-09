import { useEffect, useMemo, useState } from "react";
import api from "./api";

const emptyForm = {
  name: "",
  email: "",
  course: "",
  city: "",
  fees: "",
};

const PAGE_SIZE = 3;

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [page, setPage] = useState(1);

  // READ: Fetch students once when the component first loads.
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/students");
        setStudents(response.data);
      } catch (err) {
        setError("Unable to load students. Make sure JSON Server is running on port 5000.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const courses = useMemo(
    () => ["All", ...new Set(students.map((student) => student.course))],
    [students]
  );

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.name.toLowerCase().includes(search.trim().toLowerCase());
      const matchesCourse = courseFilter === "All" || student.course === courseFilter;
      return matchesName && matchesCourse;
    });
  }, [students, search, courseFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const visibleStudents = filteredStudents.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  useEffect(() => {
    setPage(1);
  }, [search, courseFilter]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const validateForm = () => {
    if (Object.values(form).some((value) => String(value).trim() === "")) {
      return "Please fill in all fields.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }

    if (!Number.isFinite(Number(form.fees)) || Number(form.fees) < 0) {
      return "Fees must be a valid non-negative number.";
    }

    return "";
  };

  // CREATE and UPDATE share the same controlled form.
  const handleSubmit = async (event) => {
    event.preventDefault();
    clearMessages();

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    const studentData = {
      name: form.name.trim(),
      email: form.email.trim(),
      course: form.course,
      city: form.city.trim(),
      fees: Number(form.fees),
    };

    try {
      setSaving(true);

      if (editingId !== null) {
        const response = await api.put(`/students/${editingId}`, {
          id: editingId,
          ...studentData,
        });

        // Replace the updated student without reloading the page.
        setStudents((current) =>
          current.map((student) =>
            student.id === editingId ? response.data : student
          )
        );
        setSuccess("Student details updated successfully.");
      } else {
        const response = await api.post("/students", studentData);

        // Add the new student to local state without reloading.
        setStudents((current) => [...current, response.data]);
        setSuccess("Student added successfully.");
      }

      resetForm();
    } catch (err) {
      setError(
        editingId !== null
          ? "Could not update the student. Please try again."
          : "Could not add the student. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (student) => {
    clearMessages();
    setEditingId(student.id);
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      city: student.city,
      fees: String(student.fees),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE: Confirm first, call the API, then remove from state.
  const handleDelete = async (student) => {
    const confirmed = window.confirm(`Delete ${student.name} from the student list?`);
    if (!confirmed) return;

    clearMessages();
    try {
      await api.delete(`/students/${student.id}`);
      setStudents((current) =>
        current.filter((item) => item.id !== student.id)
      );
      setSuccess(`${student.name} was deleted successfully.`);
      if (editingId === student.id) resetForm();
    } catch (err) {
      setError("Could not delete the student. Please try again.");
    }
  };

  const formatFees = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <main className="app-shell">
      
      <section className="page-heading">
        <div>
          
          <h1>Student Management</h1>
        </div>
        
      </section>

      {(error || success) && (
        <div className={`alert ${error ? "alert-error" : "alert-success"}`} role="status">
          <span>{error || success}</span>
          <button className="alert-close" onClick={clearMessages} aria-label="Dismiss message">×</button>
        </div>
      )}

      <section className="form-card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{editingId !== null ? "EDIT RECORD" : "NEW RECORD"}</p>
            <h2>{editingId !== null ? "Update student" : "Add a student"}</h2>
          </div>
          {editingId !== null && (
            <button className="text-button" type="button" onClick={resetForm}>Cancel edit</button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          <label>
            <span>Full name <b>*</b></span>
            <input name="name" value={form.name} onChange={updateField} placeholder="e.g. Aarav Patil" />
          </label>
          <label>
            <span>Email address <b>*</b></span>
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="name@example.com" />
          </label>
          <label>
            <span>Course <b>*</b></span>
            <select name="course" value={form.course} onChange={updateField}>
              <option value="">Select course</option>
              <option>React JS</option>
              <option>Next JS</option>
              <option>MERN Stack</option>
              <option>Python</option>
              <option>Full Stack Development</option>
              <option>Generative AI</option>
            </select>
          </label>
          <label>
            <span>City <b>*</b></span>
            <input name="city" value={form.city} onChange={updateField} placeholder="e.g. Pune" />
          </label>
          <label>
            <span>Fees (₹) <b>*</b></span>
            <input name="fees" type="number" min="0" step="any" value={form.fees} onChange={updateField} placeholder="15000" />
          </label>
          <div className="form-actions">
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? "Saving..." : editingId !== null ? "Update student" : "Add student"}
            </button>
            {editingId === null && (
              <button className="secondary-button" type="button" onClick={resetForm}>Clear</button>
            )}
          </div>
        </form>
      </section>

      <section className="list-section">
        <div className="section-heading list-heading">
          <div>
            <p className="eyebrow">DIRECTORY</p>
            <h2>All students <span className="inline-count">{filteredStudents.length}</span></h2>
          </div>
          <div className="filters">
            <label className="search-box">
              <span className="sr-only">Search students by name</span>
              <span className="search-icon">⌕</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name..." />
            </label>
            <label className="filter-select">
              <span className="sr-only">Filter by course</span>
              <select value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)}>
                {courses.map((course) => <option key={course} value={course}>{course === "All" ? "All courses" : course}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="table-card">
          {loading ? (
            <div className="state-message"><span className="spinner" />Loading students...</div>
          ) : error && students.length === 0 ? (
            <div className="state-message">Student records could not be loaded. Start JSON Server and refresh.</div>
          ) : visibleStudents.length === 0 ? (
            <div className="state-message">No students found. Try another search or add a student.</div>
          ) : (
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>EMAIL</th>
                    <th>COURSE</th>
                    <th>CITY</th>
                    <th>FEES</th>
                    <th className="actions-column">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="student-cell">
                          <span className="avatar">{student.name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</span>
                          <span className="student-name">{student.name}</span>
                        </div>
                      </td>
                      <td className="muted-cell">{student.email}</td>
                      <td><span className="course-pill">{student.course}</span></td>
                      <td className="muted-cell">{student.city}</td>
                      <td className="fee-cell">{formatFees(student.fees)}</td>
                      <td>
                        <div className="row-actions">
                          <button className="edit-button" onClick={() => handleEdit(student)}>Edit</button>
                          <button className="delete-button" onClick={() => handleDelete(student)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!loading && filteredStudents.length > 0 && (
            <div className="table-footer">
              <span>Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filteredStudents.length)} of {filteredStudents.length} students</span>
              <div className="pagination">
                <button disabled={page === 1} onClick={() => setPage((current) => current - 1)}>Previous</button>
                <span>Page {page} of {totalPages}</span>
                <button disabled={page === totalPages} onClick={() => setPage((current) => current + 1)}>Next</button>
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <span>StudentDesk</span>
        <span>Built with React · Axios · JSON Server</span>
      </footer>
    </main>
  );
}

export default App;
