import Layout from "../components/Layout";
import axios from "axios";
import { useEffect, useState } from "react";

export default function IssueBook() {
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [book, setBook] = useState("");
  const [student, setStudent] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  // Load books & students
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksRes, studentsRes] = await Promise.all([
          axios.get("https://backend-tt1d.onrender.com/api/books/all", {
            headers: { Authorization: token },
          }),
          axios.get("https://backend-tt1d.onrender.com/api/students/all", {
            headers: { Authorization: token },
          }),
        ]);

        setBooks(booksRes.data);
        setStudents(studentsRes.data);
      } catch{
        alert("Failed to load data. Please login again.");
      }
    };

    fetchData();
  }, [token]);

  // Issue book
  const issue = async () => {
    if (!book || !student) {
      alert("Please select both student and book");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "https://backend-tt1d.onrender.com/api/issues/book",
        { book, student },
        {
          headers: { Authorization: token },
        }
      );

      alert("✅ Book Issued Successfully");

      setBook("");
      setStudent("");
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to issue book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="issue-page">
        <h2 className="issue-title">📤 Issue Book</h2>

        <div className="issue-card">
          <div className="issue-row">
            <div className="issue-group">
              <label>Select Student</label>
              <select value={student} onChange={(e) => setStudent(e.target.value)}>
                <option value="">-- Select Student --</option>
                {students.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="issue-group">
              <label>Select Book</label>
              <select value={book} onChange={(e) => setBook(e.target.value)}>
                <option value="">-- Select Book --</option>
                {books.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="issue-actions">
            <button
              className="btn btn-primary"
              onClick={issue}
              disabled={loading}
            >
              {loading ? "Issuing..." : "📤 Issue Book"}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
