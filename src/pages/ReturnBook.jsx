import Layout from "../components/Layout";
import axios from "axios";
import { useEffect, useState } from "react";

export default function ReturnBook() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const loadData = async () => {
    try {
      const res = await axios.get("https://backend-tt1d.onrender.com/api/issues/all", {
        headers: { Authorization: token },
      });
      setIssues(res.data);
    } catch {
      alert("Failed to load issued books. Please login again.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const returnBook = async (id) => {
    if (!window.confirm("Are you sure you want to return this book?")) return;

    try {
      setLoading(true);

      await axios.delete(
        "https://backend-tt1d.onrender.com/api/issues/return/" + id,
        {
          headers: { Authorization: token },
        }
      );

      alert("✅ Book Returned Successfully");
      loadData();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to return book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="return-page">
        <h2 className="return-title">📥 Return Books</h2>

        <div className="return-card">
          <table className="return-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Book</th>
                <th>Issue Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {issues.map((i) => (
                <tr key={i._id}>
                  <td data-label="Student">{i.student?.name}</td>
                  <td data-label="Book">{i.book?.title}</td>
                  <td data-label="Date">
                    {new Date(i.issueDate).toLocaleDateString()}
                  </td>
                  <td data-label="Action">
                    <button
                      className="return-btn"
                      onClick={() => returnBook(i._id)}
                      disabled={loading}
                    >
                      {loading ? "Processing..." : "Return"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {issues.length === 0 && (
            <p style={{ textAlign: "center", marginTop: 20 }}>
              No issued books found.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}
