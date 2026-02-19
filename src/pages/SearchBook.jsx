import Layout from "../components/Layout";
import axios from "axios";
import { useEffect, useState } from "react";

export default function SearchBook() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("https://backend-tt1d.onrender.com/api/books/all")
      .then(res => setBooks(res.data));
  }, []);

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>

      <div className="search-page">

        <h2 className="search-title">🔍 Search Books</h2>

        <div className="search-bar">
          <input
            placeholder="Search by title, author or category..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="search-grid">

          {filtered.map(b => (
            <div className="book-card" key={b._id}>
              <div className="book-title">{b.title}</div>
              <div className="book-author">{b.author}</div>
              <div className="book-meta">📚 {b.category}</div>
              <div className="book-meta">📦 Available: {b.quantity}</div>
            </div>
          ))}

        </div>

        {filtered.length === 0 && (
          <p style={{ textAlign: "center", marginTop: 20 }}>
            No books found.
          </p>
        )}

      </div>

    </Layout>
  );
}
