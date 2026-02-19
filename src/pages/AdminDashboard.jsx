import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    issuedBooks: 0,
    users: 0
  });

  useEffect(() => {
    axios.get("https://backend-tt1d.onrender.com/api/stats")
      .then(res => setStats(res.data));
  }, []);

  return (
    <Layout>

      <h1 className="dashboard-title">📊 Dashboard Overview</h1>

      <div className="dashboard-grid">

        <div className="dashboard-card card-blue">
          <h2>{stats.totalBooks}</h2>
          <p>Total Books</p>
        </div>

        <div className="dashboard-card card-green">
          <h2>{stats.issuedBooks}</h2>
          <p>Books Issued</p>
        </div>

        <div className="dashboard-card card-orange">
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>

        <div className="dashboard-card card-purple">
          <h2>{stats.totalBooks - stats.issuedBooks}</h2>
          <p>Available Books</p>
        </div>

      </div>

      <div className="card recent-card">
        <h2>📚 Recent Books</h2>
        <p>Add recent books list here (optional)</p>
      </div>

    </Layout>
  );
}
