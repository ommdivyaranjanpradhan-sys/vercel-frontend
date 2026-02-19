import { Link } from "react-router-dom";

export default function Layout({ children }) {

  const toggleDark = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>📚 Library</h2>
        <Link to="/admin">Dashboard</Link>
        <Link to="/add-book">Add Book</Link>
        <Link to="/issue-book">Issue Book</Link>
        <Link to="/return-book">Return Book</Link>
        <Link to="/search">Search</Link>
        <Link to="/add-student">👨‍🎓 Add Student</Link>
      </div>

      {/* Main */}
      <div className="main-content">

        {/* Topbar */}
        <div className="topbar">
          <h3>Admin Panel</h3>
          <button className="btn btn-primary" onClick={toggleDark}>
            🌙 Toggle Dark
          </button>
        </div>

        {/* Page */}
        <div className="page">
          {children}
        </div>

      </div>
    </div>
  );
}
